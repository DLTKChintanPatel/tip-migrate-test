// LINT_TAG EEF1E7C94C94B077107662CCCADE8CD6A2D8AFA3E5E4C4B4FC57FB335D5001D8
'use strict';
import $log from 'hlog';
import CustomerTypeController from '../customerType.controller'

class CustomerTypeQueryController extends CustomerTypeController {
    constructor(customerTypeQueryService, dataService, $state, customerTypeDomain, $stateParams, $q, $scope, $location, $timeout, customerTypeService, messageDialogBoxService) {
        super("customerTypeQuery", customerTypeService, dataService, $state, customerTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
        this.scope = $scope;
        this.location = $location;
        this.customerTypeQueryService = customerTypeQueryService;
        this.parentScope = $scope.$parent.$parent;
    } 

    clearQuery(){
        $log.info('clearQuery');
        this.domain.queryData = {
            active: true
        };
    }

    queryData(){
        $log.info('queryData');
        let params = {
            customerType: this.domain.queryData.customerType,
            customerTypeDesc: this.domain.queryData.customerTypeDesc,
            rStatus: this.domain.queryData.active == true ? "A" : "I",
            businessUnit: this.userData.businessUnit
        };
        this.customerTypeQueryService.getCustomerTypeList(params)
            .then(data => {
                $log.info('customerTypeList: ', data);
                if ( data.message ) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalGridData = data.customerTypeList;
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = {};
                    this.domain.createMapSource();
                    this.$state.go('app.codemaintenance.customertype.customertypelist');
                }
            } );
    }
}

export default CustomerTypeQueryController;
