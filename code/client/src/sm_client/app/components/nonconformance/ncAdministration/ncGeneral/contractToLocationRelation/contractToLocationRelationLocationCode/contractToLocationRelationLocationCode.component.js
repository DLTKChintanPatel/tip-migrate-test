'use strict';

import template from './contractToLocationRelationLocationCode.html!text';
import controller from './contractToLocationRelationLocationCode.controller';

let contractToLocationRelationLocationCodeComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default contractToLocationRelationLocationCodeComponent;