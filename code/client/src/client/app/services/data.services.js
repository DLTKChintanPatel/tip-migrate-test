var moduleName='data.services';

const HTTP = new WeakMap();

class DataService
{
  constructor($http)
  {
    HTTP.set(this, $http);
  }

  getTasks(){
    console.log("calling odata")
    return HTTP.get(this).get('http://js.devexpress.com/Demos/DevAV/odata/Tasks').then(result=>result.data.value)
  }

  getActiveBooks(){
    return HTTP.get(this).get('/api/activeBooks').then(result => result.data );
  }

  getArchivedBooks(){
    return HTTP.get(this).get('/api/archivedBooks').then(result => result.data );
  }

  markBookRead(bookId, isBookRead){
    return HTTP.get(this).put(`/api/markRead/${bookId}`, {bookId: bookId, read: isBookRead});
  }

  addToArchive(bookId){
    return HTTP.get(this).put(`/api/addToArchive/${bookId}`,{});
  }

  checkIfBookExists(title){
    return HTTP.get(this).get(`/api/bookExists/${title}`).then(result =>  result.data );
  }

  addBook(book){
    return HTTP.get(this).post('/api/books', book);
  }

  static dataFactory($http){
    return new DataService($http);
  }
}

DataService.dataFactory.$inject = ['$http'];

angular.module(moduleName, [])
  .factory('dataSvc', DataService.dataFactory);

export default moduleName;
