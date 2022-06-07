import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FactoryCodeQueryModule } from './factoryCodeQuery/factoryCodeQuery.module';
import { FactoryCodeFormViewModule } from './factoryCodeFormView/factoryCodeFormView.module';

@NgModule({
    imports: [
        BrowserModule,
        FactoryCodeQueryModule,
        FactoryCodeFormViewModule
    ],
    entryComponents: [],
})

class FactoryCodeModule { }

export { FactoryCodeModule };