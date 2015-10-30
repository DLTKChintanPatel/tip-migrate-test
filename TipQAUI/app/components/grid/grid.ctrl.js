class GridController{
  constructor(gridService){
    this.gridService = gridService;
    console.log("GridController constructor");
  }
}

GridController.$inject = ['gridService'];
export { GridController }
