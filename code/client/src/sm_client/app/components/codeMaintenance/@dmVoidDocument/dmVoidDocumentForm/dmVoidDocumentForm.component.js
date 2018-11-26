// LINT_TAG 81B570C453683ACB51B77F876C56B1712DE805B830E46EFBD39E78E2E102C909
'use strict';

import template from './dmVoidDocumentForm.html!text';
import controller from './dmVoidDocumentForm.controller';

let dmVoidDocumentFormComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default dmVoidDocumentFormComponent;