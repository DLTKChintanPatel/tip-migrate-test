// Have to import angular first before angular-mocks
// https://github.com/Workiva/karma-jspm/issues/23
'use strict';
import angular from 'angular';
import 'angular-mocks';
import ShowHeaderModule from './showHeader'
import ShowHeaderController from './showHeader.controller';
import ShowHeaderComponent from './showHeader.component';
import ShowHeaderTemplate from './showHeader.html!text';

describe('ShowHeader', ()=>{
	let $rootScope,
	makeController;

	beforeEach(angular.mock.module(ShowHeaderModule.name));
	beforeEach(angular.mock.inject((_$rootScope_)=>{
		$rootScope = _$rootScope_;
		makeController = ()=>{
			return new ShowHeaderController();
		};
	}));

	describe('Module', ()=>{
		// test things about the component module
	});

	describe('Controller', ()=>{
		// test your controller here

		it('should have a name property [REMOVE]', ()=>{ // erase me if you remove this.name from the controller
			let controller = makeController();

			expect(controller).to.have.property('name');
		});
	});

	describe('Template', ()=>{
		// test the template
		// use Regexes to test that you are using the right bindings {{  }}

		it('should have name in template [REMOVE]', ()=>{
			expect(ShowHeaderTemplate).to.match(/{{\s?vm\.name\s?}}/g);
		});
	});


	describe('Component', ()=>{
			// test the component/directive itself
			let component = ShowHeaderComponent();

			it('should use the right template',()=>{
				expect(component.template).to.equal(ShowHeaderTemplate);
			});

			it('should use controllerAs', ()=>{
				expect(component).to.have.property('controllerAs');
			});

			it('should use the right controller', ()=>{
				expect(component.controller).to.equal(ShowHeaderController);
			});
	});
});






