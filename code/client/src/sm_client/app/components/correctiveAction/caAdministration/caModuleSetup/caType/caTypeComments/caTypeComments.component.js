// LINT_TAG 96C14E87CDA0494C3D998A98D56D4A02B15C4CFE751EEF83B439BCED2D259C3D
'use strict';
import template from './caTypeComments.html!text';
import controller from './caTypeComments.controller';

let caTypeCommentsComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default caTypeCommentsComponent;