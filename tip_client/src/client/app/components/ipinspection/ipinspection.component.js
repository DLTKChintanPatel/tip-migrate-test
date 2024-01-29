/**
 * Created by cmorton on 12/2/15.
 */
'use strict';

import template from './ipinspection.html!text';

let ipInspectionComponent = function(){
    return {
        template,
        restrict: 'E',
        scope: {}
    };
};

export default ipInspectionComponent;



