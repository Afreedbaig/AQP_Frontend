import Baseurl from "./url";

async function helper(url, options, onerr, hasRetried = false) {
    const errs = {
        TokenNotExists: "seems like your tokens got deleted please login again",
        Empty_Fields: "one or more of the required fields are empty",
        Username_Exists:
            "please try a different username as this one already exists",
        Email_Exists: "This Email already exists please try to login",
    };
    try {
        const res = await fetch(url, options);
        const data = await res.json();
        if (
            data.Errmessage &&
            data.Errmessage == "ACCESS_TOKEN_EXPIRED" &&
            !hasRetried
        ) {
            const ref = await fetch(`${Baseurl}api/refresh`, {
                method: "GET",
                credentials: "include",
            });
            if (ref.ok) return helper(url, options, onerr, true);
            console.log("hi");
            window.dispatchEvent(new Event("session:expired"));
            onerr("Please Login Again");
        } else if (
            data.Errmessage &&
            data.Errmessage == "ACCESS_TOKEN_NOT_FOUND"
        ) {
            window.dispatchEvent(new Event("session:expired"));
            onerr("Please Login Again");
        } else if (data.Errmessage && errs[data.Errmessage]) {
            onerr(errs[data.Errmessage]);
        }
        return data;
    } catch (e) {
        return onerr?.("Network error please try again..");
    }
}
export default helper;
