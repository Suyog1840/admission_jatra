'use server';

import { createClient } from '@/lib/server/supabase';
import { revalidatePath } from 'next/cache';

// Public Action to fetch counsellors
export async function getCounsellors() {
    const supabase = await createClient();
    
    // Select all counsellors, optionally order them by their creation date
    const { data, error } = await supabase
        .from('counsellors')
        .select('*')
        .order('created_at', { ascending: false });

    if (error) {
        console.error('Error fetching counsellors:', error);
        return [];
    }

    return data;
}

// Public Action to submit an enquiry against a counsellor
export async function submitEnquiry(formData: FormData) {
    const supabase = await createClient();
    
    const counsellorId = formData.get('counsellorId') as string;
    const studentName = formData.get('studentName') as string;
    const studentContact = formData.get('studentContact') as string;
    const studentEmail = (formData.get('studentEmail') as string) || null;
    const message = (formData.get('message') as string) || null;
    
    // New Fields
    const stream = formData.get('stream') as string;
    const mhtcetScore = formData.get('mhtcetScore') as string || null;
    const entranceScore = formData.get('entranceScore') as string || null;

    if (!counsellorId || !studentName || !studentContact || !stream) {
        return { success: false, error: 'Missing required fields.' };
    }

    const { error } = await supabase
        .from('inquiries')
        .insert([{
            counsellor_id: counsellorId,
            student_name: studentName,
            student_contact: studentContact,
            student_email: studentEmail,
            message: message,
            stream: stream,
            mhtcet_score: mhtcetScore,
            entrance_score: entranceScore,
            status: 'Pending'
        }]);

    if (error) {
        console.error('Error submitting enquiry:', error);
        return { success: false, error: error.message };
    }

    return { success: true };
}

// Admin Action to create a new counsellor
export async function createCounsellor(formData: FormData) {
    const supabase = await createClient();
    
    const name = formData.get('name') as string;
    const speciality = formData.get('speciality') as string;
    const experience = formData.get('experience') as string;
    const contact = formData.get('contact') as string;
    
    const qualification = formData.get('qualification') as string;
    const address = formData.get('address') as string;
    const whatsapp = formData.get('whatsapp') as string;
    const initials = formData.get('initials') as string;

    const THEMES = [
        "bg-purple-100 text-purple-700",
        "bg-slate-100 text-slate-700",
        "bg-orange-100 text-orange-700",
        "bg-green-100 text-green-700",
        "bg-blue-100 text-blue-700",
        "bg-rose-100 text-rose-700",
        "bg-pink-100 text-pink-700",
        "bg-indigo-100 text-indigo-700"
    ];
    const color = THEMES[Math.floor(Math.random() * THEMES.length)];

    if (!name) {
        return { success: false, error: 'Counsellor name is required.' };
    }

    const { data, error } = await supabase
        .from('counsellors')
        .insert([{
            name,
            speciality,
            experience,
            contact,
            qualification,
            address,
            whatsapp,
            color,
            initials
        }])
        .select();

    if (error) {
        console.error('Error creating counsellor:', error);
        return { success: false, error: error.message };
    }

    revalidatePath('/admin');
    revalidatePath('/counsellors');
    
    return { success: true, data };
}

// Admin Action to get inquiries mapped by counsellor
export async function getInquiries() {
    const supabase = await createClient();
    
    // We fetch all inquiries with their counsellor details.
    const { data, error } = await supabase
        .from('inquiries')
        .select(`
            *,
            counsellors (
                name,
                speciality
            )
        `)
        .order('created_at', { ascending: false });

    if (error) {
        console.error('Error fetching inquiries:', error);
        return [];
    }

    return data;
}

// Admin Action to delete a counsellor
export async function deleteCounsellor(id: string) {
    const supabase = await createClient();
    const { error } = await supabase
        .from('counsellors')
        .delete()
        .eq('id', id);

    if (error) {
        console.error('Error deleting counsellor:', error);
        return { success: false, error: error.message };
    }

    revalidatePath('/admin');
    revalidatePath('/counsellors');
    return { success: true };
}

// Admin Action to update Inquiry Status
export async function updateInquiryStatus(id: string, status: string) {
    const supabase = await createClient();
    const { error } = await supabase
        .from('inquiries')
        .update({ status })
        .eq('id', id);

    if (error) {
        console.error('Error updating status:', error);
        return { success: false, error: error.message };
    }

    return { success: true };
}
