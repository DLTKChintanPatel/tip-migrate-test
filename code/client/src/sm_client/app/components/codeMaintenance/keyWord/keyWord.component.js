// LINT_TAG F46481B0369FEA8838A61A4F884F52436C5DED2F0BAF7D58248AADC7BE763BD
'use strict';
import template from './keyWord.html!text';
import controller from './keyWordState.controller';

let keyWordComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default keyWordComponent;