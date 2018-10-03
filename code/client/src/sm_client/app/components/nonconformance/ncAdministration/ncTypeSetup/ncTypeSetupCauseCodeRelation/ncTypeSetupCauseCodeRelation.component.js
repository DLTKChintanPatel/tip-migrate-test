// LINT_TAG DA57DC0E932FF9E474CB14AFF304F577F0EB983BD4EA77D82FFF13DA64DAC865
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