class SupRateHistoryController{
  constructor(supRateHistoryService){
    this.supRateHistoryService = supRateHistoryService;
    console.log("SupRateHistoryController constructor");
  }
}

SupRateHistoryController.$inject = ['supRateHistoryService'];
export { SupRateHistoryController }
