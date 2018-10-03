// LINT_TAG 36400B4EBBA42A037E7951DC752F8E7441F8A02933C2DED0C414E67A8E7ECCB1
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