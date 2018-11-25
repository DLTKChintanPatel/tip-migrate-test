// LINT_TAG AE9D7FCB0560CCC10E4179385EE8D8390ADAF4E883D1AB839AA7C780F804417D
'use strict';
import template from './amTypeComments.html!text';
import controller from './amTypeComments.controller';

let amTypeCommentsComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default amTypeCommentsComponent;
