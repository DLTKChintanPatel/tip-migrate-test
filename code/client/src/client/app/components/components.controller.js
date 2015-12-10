/**
 * Created by cmorton on 12/7/15.
 */
'use strict';
import $log from 'hlog';

const USER = new WeakMap();

class ComponentController {

    constructor(name, userService, $state){
        USER.put(this,userServcie.user);
        this.name = name;
        this.$state = $state;

        this.activate();
    }

    getUser(){
        return USER.get(this);
    }

    activate(){}

}

export default ComponentController;
