/**
 * Created by cmorton on 12/7/15.
 */
'use strict';
import $log from 'hlog';

const USER = new WeakMap();

class ComponentController {

    constructor(name, dataService, $state, $q){
        USER.set(this,dataService.getUser());
        this.$q = $q;
        this.name = name;
        this.$state = $state;

    }

    getUser(){
        return USER.get(this);
    }

    //TODO: Clean this up..
    hasMoreThanOneRow(data){
        let result = false;
        $log.info('ComponentController::hasMoreThanOneRow() ',data);

        if(angular.isObject(data)){
            $log.info("isObject(true)!");
            if(!angular.isDefined(data.message) || !~data.message.indexOf('error')){
                $log.info('data.message is not defined or it does not contain the word error');
                if(data.length > 1){
                    $log.info('data.length > 1!!');
                    result = true;
                }
            }else{
                $log.info('data.message isDefined or message has the word error in it');
                $log.info('MESSAGE> ',data.message);
            }
        }

        return this.$q.when(result);
    }

    //this used to be called from this constructor. but.. since we can't
    //set stuff in child constructors before super, we have to have each child activate itself..
    //we could maybe have the router do it?? via onEnter
    activate(){}

}

export default ComponentController;
