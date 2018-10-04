// LINT_TAG F1E78B14F6DF33563D1A47A1DBF431E7671D14D1B412282E9F91D5C46CDFFA38
'use strict';
import template from './personnelTitleFindForm.html!text';
import controller from './personnelTitleFindForm.controller';

let personnelTitleFindFormComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {
            lang: '=',
			pagescope: '='
		},
		bindToController: true
	};
};

export default personnelTitleFindFormComponent;