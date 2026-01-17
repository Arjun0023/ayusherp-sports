import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const productsFilePath = path.join(process.cwd(), 'data', 'products.json');

// Helper function to read products
function getProducts() {
    const fileContents = fs.readFileSync(productsFilePath, 'utf8');
    return JSON.parse(fileContents);
}

// Helper function to write products
function saveProducts(products: any[]) {
    fs.writeFileSync(productsFilePath, JSON.stringify(products, null, 2));
}

// GET - Fetch all products or filter by category
export async function GET(request: Request) {
    try {
        const { searchParams } = new URL(request.url);
        const category = searchParams.get('category');

        const products = getProducts();

        if (category && category !== 'all') {
            const filtered = products.filter((p: any) => p.category === category);
            return NextResponse.json(filtered);
        }

        return NextResponse.json(products);
    } catch (error) {
        return NextResponse.json({ error: 'Failed to fetch products' }, { status: 500 });
    }
}

// POST - Create new product (admin only)
export async function POST(request: Request) {
    try {
        const body = await request.json();
        const products = getProducts();

        // Generate new ID
        const newId = (Math.max(...products.map((p: any) => parseInt(p.id))) + 1).toString();

        const newProduct = {
            id: newId,
            ...body,
            featured: body.featured || false
        };

        products.push(newProduct);
        saveProducts(products);

        return NextResponse.json(newProduct, { status: 201 });
    } catch (error) {
        return NextResponse.json({ error: 'Failed to create product' }, { status: 500 });
    }
}

// PUT - Update product (admin only)
export async function PUT(request: Request) {
    try {
        const body = await request.json();
        const products = getProducts();

        const index = products.findIndex((p: any) => p.id === body.id);

        if (index === -1) {
            return NextResponse.json({ error: 'Product not found' }, { status: 404 });
        }

        products[index] = { ...products[index], ...body };
        saveProducts(products);

        return NextResponse.json(products[index]);
    } catch (error) {
        return NextResponse.json({ error: 'Failed to update product' }, { status: 500 });
    }
}

// DELETE - Delete product (admin only)
export async function DELETE(request: Request) {
    try {
        const { searchParams } = new URL(request.url);
        const id = searchParams.get('id');

        if (!id) {
            return NextResponse.json({ error: 'Product ID required' }, { status: 400 });
        }

        const products = getProducts();
        const filtered = products.filter((p: any) => p.id !== id);

        if (filtered.length === products.length) {
            return NextResponse.json({ error: 'Product not found' }, { status: 404 });
        }

        saveProducts(filtered);

        return NextResponse.json({ message: 'Product deleted successfully' });
    } catch (error) {
        return NextResponse.json({ error: 'Failed to delete product' }, { status: 500 });
    }
}
