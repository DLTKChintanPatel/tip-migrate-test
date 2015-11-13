'use strict';

class SupRateHistoryService {
//  constructor ($http, mockedRateHisJSON) {
  constructor ($http) {
    console.log('SupRateHistoryService constructor!');
    this.$http = $http;

    this.testData = {

      dataSource : [{
          SiteCode: '29TEST',
          Year: 2015,
          Month: 7,
          Activity: 'N',
          Overall1Month: 90.0,
          Quality1Month: 90.0,
          Overall3Month: 90.0,
          Quality3Month: 90.0,
          Overall6Month: 90.0,
          Quality6Month: 90.0,
          Overall12Month: 90.0,
          Quality12Month: 90.0,
          RIQualityRating: 90.0,
          RIDeliveryRating: 90.0,
          SupplierNonVis: '001000-1'
        },
        {
          SiteCode: 'Billing',
          Year: 2015,
          Month: 7,
          Activity: 'N',
          Overall1Month: 90.0,
          Quality1Month: 90.0,
          Overall3Month: 90.0,
          Quality3Month: 90.0,
          Overall6Month: 90.0,
          Quality6Month: 90.0,
          Overall12Month: 90.0,
          Quality12Month: 90.0,
          RIQualityRating: 90.0,
          RIDeliveryRating: 90.0,
          SupplierNonVis: '001000-1'
        }]
    };
  }

getTestData () {
  console.log('hey testData()');
  return this.testData;
}

    //  this.test = angular.module('mockedRateHisJSON');
      //alert(test);
      /**/
      //for (var key in mockedRateHisJSON) {
      //  console.log(key, mockedRateHisJSON[key]);
        //alert(key);
//}

  static factory ($http) {
    return new SupRateHistoryService($http);
  }
}

SupRateHistoryService.factory.$inject = ['$http'];

export { SupRateHistoryService };
