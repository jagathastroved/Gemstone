import axios from "axios";

export const getCountries = async () => {
    const response = await axios.get(
        "https://countriesnow.space/api/v0.1/countries"
    );

    return response.data.data.map(
        (item: any) => item.country
    );
};

export const searchCities = async (
    query: string,
    country?: string
) => {
    const response = await axios.get(
        "https://countriesnow.space/api/v0.1/countries"
    );

    const countries = response.data.data;

    let results: any[] = [];

    countries.forEach((item: any) => {
        if (
            country &&
            item.country !== country
        ) {
            return;
        }

        item.cities.forEach((city: string) => {
            if (
                city
                    .toLowerCase()
                    .includes(query.toLowerCase())
            ) {
                results.push({
                    name: city,
                    country: item.country,
                });
            }
        });
    });

    return results.slice(0, 20);
};