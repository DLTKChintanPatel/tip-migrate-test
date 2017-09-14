'use strict';
import template from './smDocuments.html!text';
import controller from './smDocuments.controller';

let smDocumentsComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default smDocumentsComponent;
