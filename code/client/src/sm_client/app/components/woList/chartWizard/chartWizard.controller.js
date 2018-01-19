'use strict';
import $log from 'hlog';
import ComponentController from '../../components.controller';
import GridController from '../../grid/grid.controller';
import { gridOption } from '../../grid/grid.controller';
import controller from '../../../app.controller';
import lodash from 'lodash';
// import queryBuild from '../../supplierManagement/purchasingDetail/queryBuild/queryBuild';
const REST = new WeakMap();

class ChartWizardController extends ComponentController {
    constructor (dataService, ChartWizardService, $state, $stateParams, $q,$scope, $localStorage, domain, $sessionStorage,$timeout,$element){
        super('chartWizard', dataService, $state, $q, $scope);
        this.ChartWizardService = ChartWizardService;
        this.domain = domain;
        this.$localStorage = $localStorage;
        this.dataService = dataService;
        REST.set(this, dataService);   
        this.vari;

        super.activate();
        
        this.userData = this.dataService.getUser().getUserData();
        let lastPasswordChangeDate = this.userData.lastPasswordChangeDate;
        let frcPasswordChg = 0;
        
        let hasLangObj = this.userData.hasLangObj;
        if(!hasLangObj){
            let loginIdObj ={loginId:this.userData.loginId};
            REST.get(this).getLanguagePreferanceFromDB(loginIdObj).then(result =>{
                console.log("PREFERED LANGUAGE",result.data);
                    // console.log("LDATA",JSON.parse(resultLang.data.ldata));
                    // let tempLData = JSON.parse(result.data.ldata);
                    let tempLData = null;
                    let langObj = {}
                    let mruObj = {}
                    if(tempLData == null){
                        mruObj = {
                            workorder: [], 
                        }
                        langObj = {
                        language: 'en_US'
                        }
                        tempLData = {workorder: [],language: 'en_US'}
                    }else{
                        langObj = {
                            language: tempLData.language
                        }
                    }
                    REST.get(this).getLanguage(langObj).then(resultLang => {
                        this.language = resultLang.data;
                        REST.get(this).setLanguage(this.language);
                        this.userData.hasLangObj = true;
                        this.setLanguage();
                    });
                    console.log("tempLData",tempLData);
                    REST.get(this).setMRUToDataService(tempLData);   
            });
        }else{
            this.setLanguage();
        }      

        var self = this;   

        $scope.$on('UPDATE_LANG',function(event,arg){
            self.vari = self.dataService.returnLanguage();
        });

        $scope.$on('tip:logout', (event) => {
            $log.info("woList tip:logout");
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if ( angular.isUndefined(doLogout) ) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });
         

        Globalize.addCultureInfo("en", {
            messages: {
                "dxList-selectAll": "Select all",
                "dxDataGrid-headerFilterOK": "Ok",
                "dxDataGrid-headerFilterCancel": "Cancel",
                "dxDataGrid-noDataText": "No data"
            }
        });
    }

    setLanguage() {
        this.vari = this.dataService.returnLanguage();
    }       


}
export default ChartWizardController;
