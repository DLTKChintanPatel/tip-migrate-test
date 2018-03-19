'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';

var parentScope = {};
var itemMasterHoldData = {};

class ItemMasterControlFormController extends ComponentController {
	constructor($stateParams, $state, $q, $scope, dataService){
        super('ItemMasterControlFormController', dataService, $state, $q, $scope);
        this.name = 'itemMasterControlForm';
        this.dataService = dataService
        this.scope = $scope;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.initialize();
    }

    initialize(){
        this.findForm ={}
        this.isOKDisabled = false
        this.itemMasterHoldData = [];
    }

    allowFirst() {
        this.getItemMasterControl();
        return true;
    }

    getItemMasterControl(){
        this.itemMasterHoldData = itemMasterHoldData;
        // let params ={
        //     loginId: this.userData.loginId,
        //     businessUnit: this.userData.businessUnit,
        //     partNumber: parentPart
        // }
        // this.dataService.getItemMasterHold(params).then(data =>{
        //     if(data.data.message){
        //         this.warningMessage = data.data.message;
        //         angular.element('#programQuery').modal('hide');
        //         angular.element('#warningMess').modal('show');
        //     }
        //     else{
        //         this.itemMasterHoldData = data.data.gItemMasterHold;
        //     }
        // });
    }
}

export function openItemMasterControlForm(pageScope, partNumber, holdCheckEnum){
    $log.info("openItemMasterControlForm");
    // parentScope = pageScope;
    // parentPartNumber = partNumber;
    // thisController.getItemMasterControl(parentPartNumber);

    let params ={
        holdCheck: holdCheckEnum,
        loginId: pageScope.userData.loginId,
        businessUnit: pageScope.userData.businessUnit,
        partNumber: partNumber
    }
    pageScope.dataService.getItemMasterHold(params).then(data =>{
        if(data.data.message){
            // this.warningMessage = data.data.message;
            // angular.element('#programQuery').modal('hide');
            // angular.element('#warningMess').modal('show');
        }
        else{
            itemMasterHoldData = data.data.gItemMasterHold;
        }
    });

    angular.element("#itemMasterControlModal").modal("show");
}

export default ItemMasterControlFormController;