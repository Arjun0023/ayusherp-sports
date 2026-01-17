import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const categoriesFilePath = path.join(process.cwd(), 'data', 'categories.json');

// Helper function to read categories
function getCategories() {
    const fileContents = fs.readFileSync(categoriesFilePath, 'utf8');
    return JSON.parse(fileContents);
}

// Helper function to write categories
function saveCategories(categories: any[]) {
    fs.writeFileSync(categoriesFilePath, JSON.stringify(categories, null, 2));
}

// GET - Fetch all categories
export async function GET() {
    try {
        const categories = getCategories();
        return NextResponse.json(categories);
    } catch (error) {
        return NextResponse.json({ error: 'Failed to fetch categories' }, { status: 500 });
    }
}

// POST - Create new category (admin only)
export async function POST(request: Request) {
    try {
        const body = await request.json();
        const categories = getCategories();

        const newCategory = {
            id: body.slug || body.name.toLowerCase().replace(/\s+/g, '-'),
            ...body
        };

        categories.push(newCategory);
        saveCategories(categories);

        return NextResponse.json(newCategory, { status: 201 });
    } catch (error) {
        return NextResponse.json({ error: 'Failed to create category' }, { status: 500 });
    }
}

// PUT - Update category (admin only)
export async function PUT(request: Request) {
    try {
        const body = await request.json();
        const categories = getCategories();

        const index = categories.findIndex((c: any) => c.id === body.id);

        if (index === -1) {
            return NextResponse.json({ error: 'Category not found' }, { status: 404 });
        }

        categories[index] = { ...categories[index], ...body };
        saveCategories(categories);

        return NextResponse.json(categories[index]);
    } catch (error) {
        return NextResponse.json({ error: 'Failed to update category' }, { status: 500 });
    }
}

// DELETE - Delete category (admin only)
export async function DELETE(request: Request) {
    try {
        const { searchParams } = new URL(request.url);
        const id = searchParams.get('id');

        if (!id) {
            return NextResponse.json({ error: 'Category ID required' }, { status: 400 });
        }

        const categories = getCategories();
        const filtered = categories.filter((c: any) => c.id !== id);

        if (filtered.length === categories.length) {
            return NextResponse.json({ error: 'Category not found' }, { status: 404 });
        }

        saveCategories(filtered);

        return NextResponse.json({ message: 'Category deleted successfully' });
    } catch (error) {
        return NextResponse.json({ error: 'Failed to delete category' }, { status: 500 });
    }
}
