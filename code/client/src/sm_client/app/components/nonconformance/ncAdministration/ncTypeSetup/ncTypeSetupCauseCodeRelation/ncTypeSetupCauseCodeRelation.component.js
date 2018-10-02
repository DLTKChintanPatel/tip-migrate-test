'use strict';

import template from './ncTypeSetupCauseCodeRelation.html!text';
import controller from './ncTypeSetupCauseCodeRelation.controller';

let ncTypeSetupCauseCodeRelationComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default ncTypeSetupCauseCodeRelationComponent;