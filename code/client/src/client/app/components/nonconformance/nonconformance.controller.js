'use strict';
import $log from 'hlog';
import ComponentController from '../components.controller';

class NonConformanceController extends ComponentController{
    constructor(name, userService, $state){
        super(name, userService, $state);
        $log.info("NonConformanceController Constructor");
    }
}

export default NonConformanceController;
