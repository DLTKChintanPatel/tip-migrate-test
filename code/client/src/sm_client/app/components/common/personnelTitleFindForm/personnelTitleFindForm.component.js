// LINT_TAG 7C89BEE9BB0FA9563DBDC2D1B9025CC1C4942905B7E0F0F32F4A48DF8BCA1677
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