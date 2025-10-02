import Customer from "@/models/Customer";

export async function GET(request, { params }) {
    const customerCode = params.code;
    const customer = await Customer.findOne({ customerCode: customerCode });
    
    if (!customer) {
        return Response.json({ error: "Customer not found" }, { status: 404 });
    }
    
    return Response.json(customer);
}
