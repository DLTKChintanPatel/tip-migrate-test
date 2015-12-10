'use strict';
import $log from 'hlog';
import ComponentController from '../components.controller';

class NonConformanceController extends ComponentController{

    constructor(name, dataService, $state, $q){
        super(name, dataService, $state, $q);
        $log.info("NonConformanceController Constructor for[",name,"]");

    }
}

export default NonConformanceController;
