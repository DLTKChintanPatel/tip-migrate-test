import { DxHtmlEditorComponent } from "devextreme-angular";
import { Properties } from "devextreme/ui/html_editor";


export function getDefaultHtmlEditorConfig() {
    let editorConfig: Properties = {
        "height":        500,
        "valueType":     'html',
        "mediaResizing": {
            "allowedTargets": [ 'images' ],
            "enabled":        true
        },
        "toolbar": {
            "multiline": false,
            "items":     [
                "undo",
                "redo",
                "separator",
                {
                    "name":           "size",
                    "acceptedValues": [ "8pt", "10pt", "12pt", "14pt", "18pt", "24pt", "36pt" ] },
                {
                    "name":           "font",
                    "acceptedValues": [ "Arial", "Courier New", "Georgia", "Impact", "Lucida Console", "Tahoma", "Times New Roman", "Verdana" ]
                },
                "separator",
                "bold",
                "italic",
                "strike",
                "underline",
                "separator",
                "alignLeft",
                "alignCenter",
                "alignRight",
                "alignJustify",
                "separator",
                {
                    "name":           "header",
                    "acceptedValues": [ 1, 2, 3, 4, 5, false ]
                },
                "separator",
                "orderedList",
                "bulletList",
                "separator",
                "color",
                "background",
                "separator",
                "link",
                "image",
                "separator",
                "clear",
                "codeBlock",
                "blockquote"
            ]
        }
    };
    return editorConfig;
}

export function setHtmlConfigToComponent(component: DxHtmlEditorComponent, editorConfig: Properties) {
    for(let key in editorConfig) {
        if(key !== 'onInitialized') {
            component.instance.option(key, editorConfig[key]);
        }
    }
    component.instance.repaint();
}