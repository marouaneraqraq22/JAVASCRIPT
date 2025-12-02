let books = [ { id: 1, titre: "Clean Code",auteur: "R. Martin", prix: 250,stock: 12 }
             ,{ id: 2, titre: "You Don't Know JS", auteur: "Kyle Simpson", prix: 180, stock: 5 }
             ,{ id: 3, titre: "Eloquent JavaScript", auteur: "Marijn Haverbeke", prix: 150, stock: 0 } ];
             let maxid=0;
function searchMaxId(){
    for(let i =0;i<books.length;i++){
        if(books[i].id>maxid)
            maxid=books[i].id;
    }
}
searchMaxId();
function addBook(title,autor,price,s){
    maxid++;
    let book={id:maxid,titre:title,auteur:autor,prix:price,stock:s};
    books.push(book);
}
function getBooksByAuthor(autor){
    return books.filter(book=>book.auteur===autor);
}

function valeurStock(){
    let tot=0;
    for(let i=0;i<books.length;i++){
        tot=tot+book.prix*book.stock;
    }
    return tot;
}

function updateStock(idd,news){
    for(let i=0;i<books.length;i++){
        if(id===idd){
            books[i].stock=news;
        }
    }
}

function sortByPrice(){
    for(let i=0;i<books.length;i++){
        let imin=i;
        for(j=imin;j<navigator;j++){
            if(books[imin].stock>books[j].prix)
                imin=j;
        }
        if(imin!=i){
            let temp=books[i].prix;
            books[i].prix=books[imin].prix;
            books[imin].prix=temp;
        }
    }
}

function sortByPricesort(){
    books.sort(a , b => a.prix-b.prix);
}

console.log(books);
addBook("Man from mars","Jhon gray",500,25);
console.log(books);
sortByPricesort();
console.log(books);