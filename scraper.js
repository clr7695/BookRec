const url = 'https://goodreads-books.p.rapidapi.com/genres/fantasy/best';
const options = {
	method: 'GET',
	headers: {
		'x-rapidapi-host': 'goodreads-books.p.rapidapi.com'
	}
};

try {
	const response = await fetch(url, options);
	const result = await response.text();
	console.log(result);
} catch (error) {
	console.error(error);
}

