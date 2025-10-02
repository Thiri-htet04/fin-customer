import Customer from "@/models/Customer";

export async function GET(request) {
  const pno = request.nextUrl.searchParams.get("pno")
  if (pno) {
    const size = 3 // TODO fix this hard code
    const startIndex = (pno - 1) * size
    const customers = await Customer.find()
      .sort({ memberNumber: -1 })
      .skip(startIndex)
      .limit(size)
    return Response.json(customers)
  }

  const s = request.nextUrl.searchParams.get("s")
  if (s) {
    const customers = await Customer
      .find({ name: { $regex: s, $options: 'i' } })
      .sort({ memberNumber: -1 })
    return Response.json(customers)
  }

  const customers = await Customer.find().sort({ memberNumber: -1 })
  return Response.json(customers)
}

export async function POST(request) {
  const body = await request.json()
  const customer = new Customer(body)
  await customer.save()
  return Response.json(customer)
}

// for V2
export async function PUT(request) {
  const body = await request.json()
  const customer = await Customer.findByIdAndUpdate(body._id, body)
  return Response.json(customer)
}
