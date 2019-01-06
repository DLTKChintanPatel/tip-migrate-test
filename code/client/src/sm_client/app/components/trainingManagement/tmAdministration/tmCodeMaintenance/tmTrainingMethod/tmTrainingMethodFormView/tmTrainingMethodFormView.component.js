// LINT_TAG 96BBF802092ACD77EB971653AA6FF926057570D61CAD97C638B55401D8ABE98E
'use strict';
import template from './tmTrainingMethodFormView.html!text';
import controller from './tmTrainingMethodFormView.controller';

let tmTrainingMethodFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default tmTrainingMethodFormViewComponent;
