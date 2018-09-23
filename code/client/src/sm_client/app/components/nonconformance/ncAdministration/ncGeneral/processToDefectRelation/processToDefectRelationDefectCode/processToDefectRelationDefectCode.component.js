// LINT_TAG D4DDE30C38877E88478CBBDEA0AF45096CF8CC001BCC24F7F98466427BF5315E
'use strict';

import template from './processToDefectRelationDefectCode.html!text';
import controller from './processToDefectRelationDefectCode.controller';

let processToDefectRelationDefectCodeComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default processToDefectRelationDefectCodeComponent;