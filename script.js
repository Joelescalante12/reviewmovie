
async function displayMovies(){// el tamañode las imagenes y el estilo tienen problemas Arreglalo.
    const Films = await fetchMovies();
    let html = ''
    Films.forEach(element => {
       html += `
         <div class="movie"> 
            <img src="https://image.tmdb.org/t/p/w500//${element.poster_path}" alt="${element.title}">
            <div class="movie-info">
                <h3>${element.title}</h3>
                <span class="${getClassByRate(element.vote_average)}">${element.vote_average}</span>
            </div>
            <div class="overview">
                <h3>Overview</h3>
                ${element.overview}
            </div>
        </div>`;
    });
    document.querySelector('.main').innerHTML = html;
}
displayMovies();
async function fetchMovies(){ 
    const xhr = await fetch('https://api.themoviedb.org/3/discover/movie?include_adult=false&include_video=false&language=en-US&page=1&sort_by=popularity.desc', {
        method: 'GET',
        headers: {
            accept: 'application/json',
            Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJkZjEzZDc5YmExOTJjNTdmN2NjNjI1Mjk5MGZjZDhjMCIsIm5iZiI6MTczMDQwNDQwNy4wOTc5OTk4LCJzdWIiOiI2NzIzZTAzNzBjZDhhMmE1MDNhZDIxYWMiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.AevfXLaULNsR_oloGJVNp4oWpR4OWLHtyuRtx4_TFZI'
        }
    });/*.then(res => res.json())
    .then(res => console.log(res));*/

    const Images = await xhr.json();
    console.log(Images.results);
    return Images.results;
}
//me quede aqui.....................................
async function queryMovie(film) {
    const xhr = await fetch(`https://api.themoviedb.org/3/search/collection?query=${film}&include_adult=false&language=en-US&page=1`, {
        method: 'GET',
        headers: {
            accept: 'application/json',
            Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJkZjEzZDc5YmExOTJjNTdmN2NjNjI1Mjk5MGZjZDhjMCIsIm5iZiI6MTczMDQwNDQwNy4wOTc5OTk4LCJzdWIiOiI2NzIzZTAzNzBjZDhhMmE1MDNhZDIxYWMiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.AevfXLaULNsR_oloGJVNp4oWpR4OWLHtyuRtx4_TFZI'
        }
    });/*.then(res => res.json())
    .then(res => console.log(res));*/

    const Images = await xhr.json();
    const Films = Images.results
    let html = "";
    Films.forEach(element => {
        console.log(element);
        html += `
          <div class="movie"> 
             <img src="https://image.tmdb.org/t/p/w500//${element.poster_path}" alt="${element.name}">
             <div class="movie-info">
                 <h3>${element.name}</h3>
                 <span class="${getClassByRate(element.vote_average)}">${element.vote_average}</span>
             </div>
             <div class="overview">
                 <h3>Overview</h3>
                 ${element.overview}
             </div>
         </div>`;
     });

    console.log(Images.results);
    //return Images.results;  
    
    document.querySelector('.main').innerHTML = html;

}

//fetchMovies();

function getClassByRate(vote) {
    if(vote >= 8) {
        return 'green'
    } else if(vote >= 5) {
        return 'orange'
    } else {
        return 'red'
    }
}


document.querySelector('.search').addEventListener('keydown', (event) => {
    const search = document.querySelector('.search').value; 
    if (event.key === 'Enter') {
        // alert('aa');
        // console.log('Hello');
        queryMovie(search);
    }
    
});


//https://image.tmdb.org/t/p/w500/vtdEHG1j07PqLlVyhKNZRHTPKGt.jpg
//https://image.tmdb.org/t/p/w500/wwARk7hRIfHfh2n2ubN6N7lvTne.jpg


//old api https://api.themoviedb.org/3/trending/movie/day?language=en-US