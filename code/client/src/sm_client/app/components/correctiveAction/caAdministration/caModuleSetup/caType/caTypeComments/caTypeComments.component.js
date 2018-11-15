// LINT_TAG 77AD7FF327F47ABC6D9EA5A18364340B4901892144C89C328615AA82D320BC0D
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