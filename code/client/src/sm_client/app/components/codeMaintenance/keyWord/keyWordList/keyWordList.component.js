// LINT_TAG 9B4EEAD9E227FB24E9E764F5E38935956198BE0AA2047BB6777B72A0E34AB980
'use strict';
import template from './keyWordList.html!text';
import controller from './keyWordList.controller';

let keyWordListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default keyWordListComponent;
