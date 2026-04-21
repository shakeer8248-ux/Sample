exports.handler = async function(event) {
    if (event.httpMethod !== "POST") return { statusCode: 405, body: "Method Not Allowed" };

    const { personBase64, garmentBase64 } = JSON.parse(event.body);

    try {
        const response = await fetch("https://api.replicate.com/v1/predictions", {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${process.env.REPLICATE_API_TOKEN}`,
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                version: "c871bb9b046607b680449ecbae55fd8c6d945e0a1948644bf2361b6d021d3ff4",
                input: {
                    human_img: personBase64,
                    garm_img: garmentBase64,
                    category: "upper_body"
                }
            })
        });

        const data = await response.json();
        if (data.error) throw new Error(data.error);
        return { statusCode: 200, body: JSON.stringify({ id: data.id }) };

    } catch (error) {
        return { statusCode: 500, body: JSON.stringify({ error: error.message }) };
    }
};
