// LINT_TAG F995DDD3200ABAD7DDEE44E91DF561F59663F398006D645D5B6F3DEDA37AB80F
'use strict';
import template from './sourceCodeList.html!text';
import controller from './sourceCodeList.controller';

let sourceCodeListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default sourceCodeListComponent;
