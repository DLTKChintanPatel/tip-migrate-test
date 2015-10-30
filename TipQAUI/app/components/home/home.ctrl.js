class HomeController{
  constructor(homeService){
    this.homeService = homeService;
    console.log("HomeController constructor");
  }
}

HomeController.$inject = ['homeService'];
export { HomeController }
