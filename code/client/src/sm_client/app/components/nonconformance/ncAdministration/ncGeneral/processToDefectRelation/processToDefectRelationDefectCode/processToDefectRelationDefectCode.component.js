// LINT_TAG 6AA9EF9431653B5457120871F5EB0C72CC9CEEE2FCCC14246DED130603F36CE9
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