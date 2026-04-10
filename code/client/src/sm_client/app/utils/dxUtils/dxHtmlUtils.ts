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
        // Remove individual rows whose every cell is empty
        const rows = Array.from(table.querySelectorAll('tr')) as HTMLElement[];
        rows.forEach((row: HTMLElement) => {
            const cells = Array.from(row.querySelectorAll('td, th')) as HTMLElement[];
            if (cells.length === 0) return;
            const allEmpty = cells.every((cell: HTMLElement) => {
                const text = (cell.textContent || '').replace(/[\s\u00A0\u200B]+/g, '');
                return !text && !cell.querySelector('img, video, iframe, embed, object');
            });
            if (allEmpty) {
                row.parentNode?.removeChild(row);
            }
        });

        // Remove whole table if now entirely empty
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
                if (!root || !dxInstance || !root.querySelector('table')) return;

                // Check first — avoid calling removeEmptyTablesFromHtml when there's nothing to clean
                let hasEmptyContent = false;
                for (const table of Array.from(root.querySelectorAll('table')) as HTMLElement[]) {
                    for (const row of Array.from(table.querySelectorAll('tr')) as HTMLElement[]) {
                        const cells = Array.from(row.querySelectorAll('td, th')) as HTMLElement[];
                        if (cells.length === 0) continue;
                        if (cells.every((cell: HTMLElement) => {
                            const txt = (cell.textContent || '').replace(/[\s\u00A0\u200B]+/g, '');
                            return !txt && !cell.querySelector('img, video, iframe, embed, object');
                        })) { hasEmptyContent = true; break; }
                    }
                    if (hasEmptyContent) break;
                    const txt = (table.textContent || '').replace(/[\s\u00A0\u200B]+/g, '');
                    if (!txt && !table.querySelector('img, video, iframe, embed, object')) {
                        hasEmptyContent = true; break;
                    }
                }
                if (!hasEmptyContent) return;

                // Directly remove empty rows/tables from the live DOM.
                //
                // Safe because _textChangeHandler (DevExtreme) ALWAYS sets
                // _isEditorUpdating = true before calling option("value", convertedValue).
                // _processHtmlContentUpdating sees _isEditorUpdating=true → skips
                // _updateHtmlContent → DOM is NOT cleared by the cascade.
                // The queueMicrotask below then restores option('value') to root.innerHTML
                // so the DX value and Angular binding stay in sync.
                const tables = Array.from(root.querySelectorAll('table')) as HTMLElement[];
                tables.forEach((table: HTMLElement) => {
                    const rows = Array.from(table.querySelectorAll('tr')) as HTMLElement[];
                    rows.forEach((row: HTMLElement) => {
                        const cells = Array.from(row.querySelectorAll('td, th')) as HTMLElement[];
                        if (cells.length === 0) return;
                        const allEmpty = cells.every((cell: HTMLElement) => {
                            const txt = (cell.textContent || '').replace(/[\s\u00A0\u200B]+/g, '');
                            return !txt && !cell.querySelector('img, video, iframe, embed, object');
                        });
                        if (allEmpty) { row.parentNode?.removeChild(row); }
                    });
                    const txt = (table.textContent || '').replace(/[\s\u00A0\u200B]+/g, '');
                    const hasMedia = table.querySelector('img, video, iframe, embed, object') !== null;
                    if (!txt && !hasMedia) { table.parentNode?.removeChild(table); }
                });

            } catch (error) {
                $log.error('Bug #2599197: Error removing empty rows/tables:', error);
            }
        }, 0);
    };

    quillInstance.on('text-change', (_delta: any, _oldDelta: any, _source: string) => {
        // Only run empty-table cleanup when the user actually deleted content.
        // Paste fires with source='user' (devextreme-quill clipboard.js uses Quill.sources.USER)
        // but produces only insert ops — running cleanup after paste removes intentionally-empty
        // cells in the pasted table.  Check for a delete op to distinguish deletion from paste.
        if (_source === 'user' && _delta?.ops?.some((op: any) => op.delete !== undefined)) {
            removeEmptyTables();
        }

        // Microtask correction for raw-DOM Excel/Office tables.
        //
        // When tables live outside Quill's blot tree, _textChangeHandler calls
        // _deltaConverter.toHtml() → returns "" → sets option('value', "") via
        // _isEditorUpdating=true (DOM not cleared because _processHtmlContentUpdating
        // skips _updateHtmlContent when _isEditorUpdating is set).
        //
        // However option('value') is now "" while DOM still has the table.  The
        // Angular [value] binding (one-way on inline editors) won't re-push "" unless
        // it detects a change, and for [(value)] on the zoom form the DX wrapper
        // compares the new value with the stored option value — if they match after
        // our correction below, no re-apply occurs and the DOM stays intact.
        //
        // Fix: after _textChangeHandler runs (synchronous in this dispatch), queue a
        // microtask to restore option('value') to root.innerHTML via _isEditorUpdating
        // so valueChanged fires with the actual content → Angular binding stays aligned.
        const dxInst = quillInstance._dxInstance;
        const root = quillInstance.root;
        if (dxInst && root) {
            queueMicrotask(() => {
                if (!dxInst.option('value') && root.querySelector('table')) {
                    (dxInst as any)._isEditorUpdating = true;
                    dxInst.option('value', root.innerHTML);
                    (dxInst as any)._isEditorUpdating = false;
                }
            });
        }
    });

    if (quillInstance.root && !quillInstance.root._tipKeydownInstalled) {
        quillInstance.root._tipKeydownInstalled = true;
        quillInstance.root.addEventListener('keydown', (e: KeyboardEvent) => {
            if (e.key === 'Backspace' || e.key === 'Delete') {
                removeEmptyTables();
            }
        });
    }

    // NOTE: The component-aware paste fallback (which also updates el.dataSource[bindValue]
    // to prevent Angular CD from pushing back a stale value) is installed in
    // htmlEditorOnContentReady of tip-qa-ui.component.ts and tip-qa-ui-signal/tip-qa-ui.component.ts.
    // Those handlers set _tipPasteFallbackInstalled=true BEFORE calling removeFontOnPasteFromHtml,
    // so this block is intentionally skipped for component-managed editors.
    // For non-component editors (e.g. the zoom-memo form set up via setHtmlConfigToComponent),
    // a paste fallback is not needed because the zoom form uses [(value)] two-way binding
    // which keeps DX and Angular in sync regardless of the DOM injection path.

    // Bug #2599197: Backup sync on blur to persist pasted tables that were never edited.
    // If the user pastes an Excel/Office table and immediately saves (without typing),
    // _textChangeHandler skips the null→"" update (_isNullValueConverted) so the signal stays
    // null.  Blur fires when focus leaves the editor (e.g. tab out or click save) and syncs
    // the raw DOM HTML into the DX value so saving captures the actual content.
    // NOTE: The expand/zoom case is now handled by getCurrentHtml snapshot in openZoomMemoForm
    // — the blur handler is NOT called for expand because the button is a <span>, not focusable.
    //
    // WHY 'blur' instead of Quill's 'selection-change':
    //   When the cursor is inside a raw-DOM table cell, Quill's internal selection is null.
    //   Clicking expand does NOT change it → 'selection-change' never fires.
    //   The native 'blur' event fires whenever browser focus leaves the editor div. ✓
    //
    // WHY _isEditorUpdating: option('value', html) normally runs clipboard.convert(html) →
    //   setContents(delta). For Excel HTML this may produce empty Delta → table destroyed.
    //   With _isEditorUpdating, _processHtmlContentUpdating skips _updateHtmlContent
    //   (DOM untouched) but still fires valueChanged with rootHtml → signal updated ✓.
    if (quillInstance.root && !quillInstance.root._tipBlurSyncInstalled) {
        quillInstance.root._tipBlurSyncInstalled = true;
        quillInstance.root.addEventListener('blur', () => {
            const root = quillInstance.root;
            const dxInstance = quillInstance._dxInstance;
            if (!root || !dxInstance) return;
            if (!root.querySelector('table')) return;
            const rootHtml = root.innerHTML;
            if (rootHtml !== dxInstance.option('value')) {
                // Set _isEditorUpdating = true to bypass _updateHtmlContent.
                // Normally option('value', html) calls clipboard.convert(html) →
                // quill.setContents(delta). For raw-DOM Excel tables (no blot registration),
                // that conversion produces an empty Delta which destroys the table from the
                // DOM and then _textChangeHandler reads getSemanticHTML() = "" → signal = "".
                // By setting _isEditorUpdating first, _processHtmlContentUpdating skips
                // _updateHtmlContent entirely (DOM not touched, table preserved) but still
                // calls super._optionChanged → valueChanged fires with rootHtml → signal
                // updated correctly before zoom's setTimeout(0) reads it.
                (dxInstance as any)._isEditorUpdating = true;
                dxInstance.option('value', rootHtml);
                (dxInstance as any)._isEditorUpdating = false;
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