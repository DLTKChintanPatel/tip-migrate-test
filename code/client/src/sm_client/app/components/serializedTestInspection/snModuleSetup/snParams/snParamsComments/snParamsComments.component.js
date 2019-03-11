// LINT_TAG C2CABD4DDB4FDAFD56C89F899FBAAAE6C7D874824E607CF3B2B805A17D101035
'use strict';
import template from './snParamsComments.html!text';
import controller from './snParamsComments.controller';

let snParamsCommentsComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default snParamsCommentsComponent;
