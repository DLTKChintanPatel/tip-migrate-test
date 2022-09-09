'use strict';

import template from '../ncTypeSetupDispCodeRelation.html-modified.js';
import controller from './ncTypeSetupDispCodeRelation.controller';

let ncTypeSetupDispCodeRelationComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default ncTypeSetupDispCodeRelationComponent;