exports.handler = async () => {
  try {
    const response = await fetch(
      "https://certnew.com/api/v1/packages"
    );

    const data = await response.json();

    return {
      statusCode: response.status,
      headers: {
        "Content-Type": "application/json",
        "Cache-Control": "no-store"
      },
      body: JSON.stringify(data)
    };
  } catch (error) {
    return {
      statusCode: 502,
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        ok: false,
        error: "CERTNEW_CONNECTION_FAILED",
        message: error.message
      })
    };
  }
};
