import Customer from "@/models/Customer";

export async function GET(request, { params }) {
    const memberNumber = params.memberNumber;
    const customer = await Customer.findOne({ memberNumber: Number(memberNumber) });
    
    if (!customer) {
        return Response.json({ error: "Customer not found" }, { status: 404 });
    }
    
    return Response.json(customer);
}
