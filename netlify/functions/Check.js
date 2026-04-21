exports.handler = async function(event) {
    if (event.httpMethod !== "GET") return { statusCode: 405, body: "Method Not Allowed" };

    try {
        const response = await fetch(`https://api.replicate.com/v1/predictions/${event.queryStringParameters.id}`, {
            headers: {
                "Authorization": `Bearer ${process.env.REPLICATE_API_TOKEN}`
            }
        });

        const data = await response.json();
        return { statusCode: 200, body: JSON.stringify({ status: data.status, output: data.output }) };

    } catch (error) {
        return { statusCode: 500, body: JSON.stringify({ error: error.message }) };
    }
};
