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



    //this used to be called from this constructor. but.. since we can't
    //set stuff in child constructors before super, we have to have each child activate itself..
    //we could maybe have the router do it?? via onEnter
    activate(){}

}

export default ComponentController;
