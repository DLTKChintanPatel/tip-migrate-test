// LINT_TAG 1A4E0C5D71B37DA7C22534486558A8730473F999C22ED15E7E9057C2539E982C
'use strict';
import BaseComponentController from "src/sm_client/app/components/baseComponent.controller";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { MenuItemAccessDomain } from "./menuItemAccess.domain";

export class MenuItemAccessCommonController extends BaseComponentController {


    constructor(name: string, public menuItemAccessDomain: MenuItemAccessDomain, public tipSharedService: TipSharedService) {
        super(name, tipSharedService.dataService, tipSharedService.uiRouter, menuItemAccessDomain, tipSharedService);
        // super('menuItemAccess', dataService, menuItemAccessDomain, menuItemAccessService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.activate();

        //Base MenuItemAccessController is called at every tab swich
        //because of inheritence, we need to initialize this gt tool at first
        
        //Initialize the gtTool
        // let that = this;
        // menuItemAccessDomain.gtTool = {
        //     hideTool: true,
        //     disabledbtn: {},
        //     menuGtAccessRecord: {},
        //     menuGtAccessList: [],
        //     init: (data) => {
        //         this.currentRecordIndex = 0;
        //         if (data.menuGtAccessList && data.menuGtAccessList.length > 0) {
        //             this.menuGtAccessList = data.menuGtAccessList;
        //             this.menuGtAccessRecord = this.menuGtAccessList[0];
        //         } else {
        //             this.menuGtAccessList = [];
        //             this.menuGtAccessRecord = {};
        //         }
        //         this.hideTool = false;
        //         this.updateGTModuleState();

        //     },
        //     updateGTModuleState: () => {
        //         let totalRecord = this.menuGtAccessList.length;
        //         this.disabledbtn = {
        //             firstBtn: !(totalRecord > 0 && this.currentRecordIndex > 0),
        //             prevBtn: !(totalRecord > 0 && this.currentRecordIndex > 0),
        //             nextBtn: !(totalRecord > 0 && this.currentRecordIndex < totalRecord - 1),
        //             lastBtn: !(totalRecord > 0 && this.currentRecordIndex < totalRecord - 1)
        //         }
        //         this.menuGtAccessRecord = this.menuGtAccessList[this.currentRecordIndex];
        //         that.menuItemAccessScope.$broadcast('MODULE_TYPE_CHANGED');
        //     },
        //     reset: () => {
        //         this.currentRecordIndex = -1;
        //         this.menuGtAccessList = [];
        //         this.menuGtAccessRecord = {
        //             gtype: '',
        //             gtypeDesc: '',
        //             stockRoom: '',
        //             stockRoomDesc: '',
        //             acGtAsn: -1
        //         };
        //         let gtTool = this;
        //         gtTool.hideTool = true;
        //         gtTool.disabledbtn = {
        //             firstBtn: true,
        //             prevBtn: true,
        //             nextBtn: true,
        //             lastBtn: true
        //         };
        //     }
        // }
    }

    activate() {
        super.activate();
    }
}
