'use strict';

import template from './ncTypeSetupDispCodeRelation.html!text';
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