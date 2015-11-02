class SupRateHistoryController{
  constructor(supRateHistoryService){
    this.supRateHistoryService = supRateHistoryService;
    console.log("SupRateHistoryController constructor");
  }
}

SupRateHistoryController.$inject = ['SupRateHistoryService'];
export { SupRateHistoryController }
