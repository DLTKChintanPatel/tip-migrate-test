import { DxHtmlEditorComponent } from "devextreme-angular";
import { Properties } from "devextreme/ui/html_editor";
import $log from 'hlog';
import lodash from 'lodash';

export function getDefaultHtmlEditorConfig() {
    let editorConfig: Properties = {
        "height":        500,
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
                // {
                //      "name":           "font",
                //      // "acceptedValues": [ "Arial", "Courier New", "Georgia", "Impact", "Lucida Console", "Tahoma", "Times New Roman", "Verdana" ]
                //      "acceptedValues": ["Unifont", "Arial", "Calibri", "Simsun", "Malgun Gothic", "MingLiU" ]
                // },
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
    // Guard against null instance - component may not be fully initialized yet
    if (!component || !component.instance) {
        return;
    }

    // Apply options using the original method
    for(let key in editorConfig) {
        if(key !== 'onInitialized') {
            component.instance.option(key, editorConfig[key]);
        }
    }

    // Apply Quill-specific optimizations when the editor is ready
    component.instance.on('contentReady', () => {
        if (component.instance) {
            const quillInstance = component.instance.getQuillInstance();
            if (quillInstance) {
                // Optimize Quill's update cycle for faster typing
                if (quillInstance.options && quillInstance.options.modules && quillInstance.options.modules.keyboard) {
                    quillInstance.options.modules.keyboard.delay = 0;
                }

                // Reduce history overhead during typing
                if (quillInstance.history) {
                    quillInstance.history.delay = 1000;
                    quillInstance.history.maxStack = 50;
                }

                // Store DevExtreme instance on Quill so setupEmptyTableCleanup can use it
                quillInstance._dxInstance = component.instance;
                removeFontOnPasteFromHtml(quillInstance);

                const container = quillInstance.container;
                const editorContent = container != null ? container.querySelector('.ql-editor') : null;
                if (editorContent) {
                    setupEditorLinkHandlers(editorContent, () => component.instance.option('readOnly'));
                }
            }
        }
    });
    component.instance.repaint();
}

export function removeHeadAndBodyTagsFromHTML ( memoText: string ): string {
    let htmlText = memoText;
    $log.info( 'Original text :' + htmlText );
    let wrapped = $( "<div>" + htmlText + "</div>" );
    wrapped.find( "meta" ).remove();
    wrapped.find( "title" ).remove();
    memoText = wrapped.html();
    $log.info( 'Modified text with Head and Body removed :' + memoText );
    return memoText;
}

/*
function argument: quillInstance
This function converts font of pasted html to Open Sans.
Basically, it overrides the font attribute of pasted html.
Also auto-removes empty table shells left behind when a user deletes all content
inside a table that was pasted from MS Office (Bug #2599197).
*/
export function removeFontOnPasteFromHtml(quillInstane: any){
    // Instead of using a costly deep clone on every operation,
    // make a more efficient copy only of the attributes object
    quillInstane.clipboard.addMatcher(Node.ELEMENT_NODE, (node, delta) => {
        delta.ops = delta.ops.map(op => {
            // Don't deep clone the entire operation, which is expensive
            if (op.attributes) {
                // Create a shallow copy of the attributes only
                op.attributes = { ...op.attributes, font: 'Open Sans' };
            }
            return op;
        });
        return delta;
    });

    setupEmptyTableCleanup(quillInstane);
}

/*
Bug #2599197: Synchronously strip empty table shells from an HTML string.
Used in zoomMemoFormClickOk to clean the value at OK-click time, because
setupEmptyTableCleanup runs asynchronously (setTimeout 0) and may not have
fired yet when the user clicks OK immediately after deleting table content.
*/
export function removeEmptyTablesFromHtml(html: string): string {
    if (!html) return html;
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = html;
    const tables = Array.from(tempDiv.querySelectorAll('table')) as HTMLElement[];
    tables.forEach((table: HTMLElement) => {
        const text = (table.textContent || '').replace(/[\s\u00A0\u200B]+/g, '');
        const hasMedia = table.querySelector('img, video, iframe, embed, object') !== null;
        if (!text && !hasMedia) {
            table.parentNode?.removeChild(table);
        }
    });
    return tempDiv.innerHTML.trim();
}

/*
Bug #2599197: Shared empty-table cleanup for ALL DevExtreme HTML editors.
When a user deletes all content inside a table pasted from MS Office, the empty
table shell stays in the editor and prints as a visible grid on NC reports.
After every user edit, this removes any table whose cells are entirely empty.
Called from setHtmlConfigToComponent (covers all manual editors) and
htmlEditorOnContentReady in tip-qa-ui (covers all dynamic fields).

Requires quillInstance._dxInstance to be set to the DevExtreme dxHtmlEditor
instance before calling this function. Pasted tables are stored as raw HTML
outside Quill's blot tree, so cleanup must remove them directly from the DOM
and then immediately call option('value', ...) to sync the blot tree before
Quill's MutationObserver fires and attempts to reconcile.
*/
export function setupEmptyTableCleanup(quillInstance: any) {
    if (!quillInstance || quillInstance._tipEmptyTableCleanupInstalled) return;
    quillInstance._tipEmptyTableCleanupInstalled = true;

    const removeEmptyTables = () => {
        setTimeout(() => {
            try {
                const root = quillInstance.root;
                const dxInstance = quillInstance._dxInstance;
                if (!root || !dxInstance) return;

                const tables = Array.from(root.querySelectorAll('table')) as HTMLElement[];
                if (tables.length === 0) return;

                let removedAny = false;
                tables.forEach((table: HTMLElement) => {
                    const text = (table.textContent || '').replace(/[\s\u00A0\u200B]+/g, '');
                    const hasMedia = table.querySelector('img, video, iframe, embed, object') !== null;
                    if (!text && !hasMedia) {
                        // Remove directly from the live DOM first. The table is raw HTML
                        // that Quill does not track in its blot tree, so removeChild sticks.
                        table.parentNode?.removeChild(table);
                        removedAny = true;
                    }
                });

                if (!removedAny) return;

                // Immediately sync Quill's blot tree with the cleaned DOM by calling
                // option() BEFORE Quill's own MutationObserver fires (it runs as a
                // microtask after our synchronous code). option() → setContents()
                // updates the blot tree synchronously, so when MutationObserver
                // reconciles it sees no conflict and does not restore the removed table.
                const newValue = root.innerHTML.trim();
                dxInstance.option('value', newValue || '');

            } catch (error) {
                $log.error('Bug #2599197: Error removing empty table:', error);
            }
        }, 0);
    };

    quillInstance.on('text-change', (delta: any, oldDelta: any, source: string) => {
        if (source !== 'user') return;
        removeEmptyTables();
    });

    if (quillInstance.root && !quillInstance.root._tipKeydownInstalled) {
        quillInstance.root._tipKeydownInstalled = true;
        quillInstance.root.addEventListener('keydown', (e: KeyboardEvent) => {
            if (e.key === 'Backspace' || e.key === 'Delete') {
                removeEmptyTables();
            }
        });
    }
}



export function getDefaultTinyMCEEditorConfig(self: any, isReadOnly: boolean) {
    let editorConfig = {
        license_key: 'gpl',
        branding: false,
        elementpath: false,
        base_url: 'assets/tinymce', // Root for resources
        suffix: '.min',
        readonly: false,
        browser_spellcheck: false,
        content_css: [
            'assets/global/css/tinymceCustom.css',
            'assets/global/css/bootstrap.css',
            'assets/global/css/devExTheme.css'
        ],
        menubar: false,
        plugins: [
            'advlist', 'autolink', 'link', 'image', 'lists',
            'searchreplace', 'fullscreen', 'media', 'table'
          ],
        toolbar: 'styles | bold italic underline strikethrough subscript superscript | fontsize | forecolor backcolor | alignleft aligncenter alignright alignjustify | ' +
            'bullist numlist outdent indent | link image media fullscreen',
        font_size_formats: "8px 9px 10px 11px 12px 14px 18px 24px 36px",
        paste_data_images: true, // if you want to support inline images
        paste_enable_default_filters: false,
        paste_webkit_styles: 'all',
        paste_merge_formats: true,
        paste_retain_style_properties: 'all',
        image_title: true,
        automatic_uploads: true,
        file_picker_types: 'image',
        file_picker_callback: (cb, value, meta) => {
            const input = document.createElement('input');
            input.setAttribute('type', 'file');
            input.setAttribute('accept', 'image/*');
            input.onchange = () => {
                const file = input.files[0];
                if (file) {
                    const reader = new FileReader();
                    reader.onload = () => {
                        cb(reader.result as string, { title: file.name });
                    };
                    reader.onerror = () => {
                        $log.error('Image uploading or loading failed');
                    };
                    reader.readAsDataURL(file);
                }
            };
            input.click();
        },
        images_upload_handler: (blobInfo, progress) => new Promise((resolve, reject) => {
            try {
                // blobInfo.blob() gives the blob
                // blobInfo.base64() gives the base64 string data
                const base64str = `data:${blobInfo.blob().type};base64,${blobInfo.base64()}`;
                resolve(base64str); // Resolve the promise with the base64 data URI
            } catch (e) {
                reject({ message: "Image to base64 conversion failed: " + e.message, remove: true });
            }
        }),
        setup: (editor) => {
            editor.on('input', (event) => {
                if (!editor.hasFocus()) {
                    return;
                }
                self.updateSpecificInstructionText();

                // Bug #2599197: When a user deletes all content inside a table pasted
                // from MS Office, the empty table shell stays and prints as a grid.
                // Remove any table whose cells are entirely empty after each edit.
                try {
                    const tables = editor.dom.select('table');
                    tables.forEach((table: HTMLElement) => {
                        const text = (table.textContent || '').replace(/[\s\u00A0\u200B]+/g, '');
                        const hasMedia = table.querySelector('img, video, iframe, embed, object') !== null;
                        if (!text && !hasMedia) {
                            editor.dom.remove(table);
                        }
                    });
                } catch (error) {
                    $log.error('Bug #2599197: Error removing empty table in TinyMCE:', error);
                }
            });

            editor.on('click', (event) => {
                if (event.target.type === 'checkbox') {
                    setTimeout(() => {
                        const checkboxElement = event.target;

                        checkboxElement.checked = !checkboxElement.checked;
                        checkboxElement.dispatchEvent(new Event('change'));
                    }, 300);
                    self.updateSpecificInstructionText();
                }
            });
        },
        init_instance_callback: (editor) => {
            self.tinyMceLoaded.set(true);

            self.tinyMceEditor()?.editor?.off('blur');
        },
        content_style: `
            body {
                padding: 10px;
                font-family: "Open Sans", sans-serif;
                overflow-x: auto;
            }
            table, th, td {
                border: 1px solid black;
                border-collapse: collapse;
            }
            th, td {
                padding: 5px;
            }
            `
    };
    if (isReadOnly) {
        editorConfig.readonly = true;
    }
    return editorConfig;
}



/**
 * Normalize a link's href attribute by adding https:// if no protocol is present
 * @param link The anchor element to normalize
 */
function normalizeLinkHref(link: HTMLAnchorElement) {
    const hrefValue = link.getAttribute('href')?.trim();

    // Don't modify fragment identifiers, empty strings, or javascript: URLs
    if (!hrefValue || hrefValue.startsWith('#') || hrefValue.startsWith('javascript:')) {
        return;
    }

    if (!/^([a-z][a-z0-9+.-]*):/.test(hrefValue)) {
        // No protocol found, add https://
        link.setAttribute('href', 'https://' + hrefValue);
    }
}

function normalizeAllLinks(editorContent: Element) {
    const links = editorContent.querySelectorAll('a');
    links.forEach(link => normalizeLinkHref(link as HTMLAnchorElement));
}

/**
 * Setup link navigation for HTML editor
 * @param editorContent The .ql-editor element
 * @param getReadOnlyState Function to check if editor is read-only
 */
export function setupEditorLinkHandlers(editorContent: Element, getReadOnlyState: () => boolean) {
    // Enable link navigation: Ctrl+Click in edit mode, regular click in read-only mode
    // Uses event delegation for performance (one handler per editor, not per link)
    if (editorContent && !editorContent.hasAttribute('data-link-handler-attached')) {
        editorContent.setAttribute('data-link-handler-attached', 'true');

        // Normalize all existing links on initialization
        normalizeAllLinks(editorContent);

        // Debounced normalization to avoid excessive calls during mouse movement
        // Use proper type for timeout handle
        let normalizeTimeout: ReturnType<typeof setTimeout> | null = null;
        let isNormalizing = false;
        const debouncedNormalize = () => {
            // Skip if already normalizing to prevent race conditions
            if (isNormalizing) return;

            if (normalizeTimeout) {
                clearTimeout(normalizeTimeout);
            }
            normalizeTimeout = setTimeout(() => {
                isNormalizing = true;
                normalizeAllLinks(editorContent);
                isNormalizing = false;
                normalizeTimeout = null;
            }, 100);
        };

        // Normalize links when mouse enters the editor area
        // This ensures newly inserted links are normalized before user clicks them
        // Debounced to minimize performance impact
        editorContent.addEventListener('mouseenter', debouncedNormalize, false);

        editorContent.addEventListener('click', (event: MouseEvent) => {
            const target = event.target as HTMLElement;
            const link = target.closest('a') as HTMLAnchorElement;
            if (link) {
                const hrefValue = link.getAttribute('href');

                if (hrefValue) {
                    const isReadOnly = getReadOnlyState();
                    if (isReadOnly || event.ctrlKey || event.metaKey) {
                        event.preventDefault();
                        window.open(hrefValue, '_blank', 'noopener,noreferrer');
                    }
                }
            }
        }, false);

        // Normalize links when user right-clicks (before context menu opens)
        // This ensures context menu "Open in new tab" works correctly
        editorContent.addEventListener('contextmenu', () => {
            normalizeAllLinks(editorContent);
        }, false);
    }
}