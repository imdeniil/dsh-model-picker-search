window.__ModuleLoader__.load({
	id: "dsh-model-picker-search",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;
		Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
		let react_jsx_runtime = require("react/jsx-runtime");
		let react = require("react");
		let _deepseek_ai_dsh_client_ui_primitives = require("@deepseek-ai/dsh-client-ui-primitives");
		//#region styles.js
		const STYLE_ID = "dsh-model-picker-search/styles";
		const css = `
.dmpRoot{min-width:0;position:relative}
.dmpTrigger{min-width:0;max-width:220px;height:28px;color:var(--dsw-alias-label-secondary);cursor:pointer;background:0 0;border:none;border-radius:24px;outline:none;align-items:center;gap:4px;padding:0 4px 0 8px;font-size:13px;font-weight:500;line-height:20px;display:flex}
.dmpTrigger:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover)}
.dmpTrigger:focus-visible{box-shadow:0 0 0 2px var(--dsw-alias-border-l3)}
.dmpTrigger:disabled{color:var(--dsw-alias-label-dimmed);cursor:default}
.dmpTriggerLabel{text-overflow:ellipsis;white-space:nowrap;min-width:0;overflow:hidden}
.dmpTriggerEffort{color:var(--dsw-alias-label-caption);flex:none}
.dmpChevron{color:var(--dsw-alias-label-caption);flex:none;transition:transform .12s}
.dmpChevronOpen{transform:rotate(180deg)}
.dmpMenu{z-index:20;border:1px solid var(--dsw-alias-border-inverted);background:var(--dsw-specific-menu);width:min(400px,100vw - 32px);max-height:min(480px,100vh - 96px);box-shadow:var(--dsw-shadow-lv3);color:var(--dsw-alias-label-primary);--dsh-scrollbar-thumb:var(--dsw-alias-scrollbar-bg-l2);--dsh-scrollbar-thumb-hover:var(--dsw-alias-scrollbar-hover-l2);border-radius:12px;flex-direction:column;padding:4px;display:flex;position:absolute;bottom:calc(100% + 8px);right:0;overflow:hidden}
.dmpStatus,.dmpEmpty{color:var(--dsw-alias-label-tertiary);padding:10px;font-size:13px;line-height:20px;flex:none}
.dmpError,.dmpWarning{background:var(--dsw-alias-interactive-bg-hover-danger);color:var(--dsw-alias-state-error-primary);border-radius:8px;justify-content:space-between;align-items:flex-start;gap:8px;margin-bottom:4px;padding:7px 8px;font-size:12px;line-height:18px;display:flex;flex:none}
.dmpWarning{background:var(--dsw-alias-bg-module-platform);color:var(--dsw-alias-state-warn-label)}
.dmpRetry{color:inherit;font:inherit;cursor:pointer;background:0 0;border:none;flex:none;padding:0;font-weight:600}
.dmpBack{width:100%;min-height:34px;color:var(--dsw-alias-label-secondary);cursor:pointer;background:0 0;border:none;border-radius:8px;outline:none;align-items:center;gap:6px;padding:4px 8px;font-size:12px;font-weight:500;line-height:18px;display:flex;flex:none}
.dmpBack:hover,.dmpBack:focus-visible{background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-primary)}
.dmpSearchWrap{position:relative;display:flex;align-items:center;padding:4px 4px 2px;flex:none}
.dmpSearchWrap svg{position:absolute;left:12px;color:var(--dsw-alias-label-tertiary);pointer-events:none}
.dmpSearch{width:100%;box-sizing:border-box;border:1px solid var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-layer-1);height:32px;color:var(--dsw-alias-label-primary);font:inherit;border-radius:8px;outline:none;padding:0 30px 0 32px;font-size:13px}
.dmpSearch::placeholder{color:var(--dsw-alias-label-tertiary)}
.dmpSearch:focus-visible{border-color:var(--dsw-alias-state-business-primary);box-shadow:0 0 0 2px color-mix(in srgb, var(--dsw-alias-state-business-primary) 18%, transparent)}
.dmpSearchClear{position:absolute;right:10px;width:18px;height:18px;display:grid;place-items:center;color:var(--dsw-alias-label-tertiary);cursor:pointer;background:0 0;border:none;border-radius:4px;padding:0}
.dmpSearchClear:hover{color:var(--dsw-alias-label-primary)}
.dmpFilters{display:flex;align-items:center;flex-wrap:wrap;gap:4px;padding:4px 4px 6px;max-height:92px;overflow-y:auto;flex:none}
.dmpFilters>span{color:var(--dsw-alias-label-tertiary);font-size:12px;line-height:18px;margin-right:2px}
.dmpChip{max-width:140px;height:24px;color:var(--dsw-alias-label-secondary);cursor:pointer;background:0 0;border:1px solid var(--dsw-alias-border-l2);border-radius:12px;outline:none;align-items:center;padding:0 10px;font-size:12px;line-height:18px;display:inline-flex}
.dmpChipLabel{text-overflow:ellipsis;white-space:nowrap;min-width:0;overflow:hidden}
.dmpChip:hover,.dmpChip:focus-visible{border-color:var(--dsw-alias-border-l3);color:var(--dsw-alias-label-primary)}
.dmpChip[aria-pressed="true"]{background:color-mix(in srgb, var(--dsw-alias-state-business-primary) 14%, transparent);border-color:color-mix(in srgb, var(--dsw-alias-state-business-primary) 40%, transparent);color:var(--dsw-alias-label-primary);font-weight:600}
.dmpSummary{color:var(--dsw-alias-label-tertiary);padding:0 10px 4px;font-size:11px;line-height:16px;flex:none}
.dmpGroups{min-height:0;overflow-y:auto;flex:1}
.dmpGroup+.dmpGroup{margin-top:4px}
.dmpGroupTitle{z-index:1;background:var(--dsw-specific-menu);color:var(--dsw-alias-label-tertiary);padding:5px 8px 3px;font-size:12px;font-weight:500;line-height:18px;position:sticky;top:0}
.dmpOption{width:100%;min-height:38px;color:inherit;text-align:left;cursor:pointer;background:0 0;border:none;border-radius:10px;outline:none;align-items:center;gap:8px;padding:6px 8px;display:flex}
.dmpOption:hover:not(:disabled),.dmpOption:focus-visible{background:var(--dsw-alias-interactive-bg-hover)}
.dmpSelected{background:0 0}
.dmpOption:disabled{color:var(--dsw-alias-label-dimmed);cursor:default}
.dmpOptionCopy{flex-direction:column;flex:1;min-width:0;display:flex}
.dmpModelName{color:inherit;text-overflow:ellipsis;white-space:nowrap;font-size:14px;font-weight:500;line-height:20px;overflow:hidden}
.dmpModelId{color:var(--dsw-alias-label-caption);text-overflow:ellipsis;white-space:nowrap;font-size:11px;line-height:16px;overflow:hidden}
.dmpDescription{color:var(--dsw-alias-label-tertiary);text-overflow:ellipsis;white-space:nowrap;font-size:12px;line-height:18px;overflow:hidden}
.dmpCheck{color:var(--dsw-alias-label-primary);flex:0 0 18px;place-items:center;display:grid}
.dmpCell{width:100%;height:40px;color:var(--dsw-alias-label-primary);cursor:pointer;text-align:left;background:0 0;border:none;border-radius:10px;align-items:center;gap:8px;padding:0 10px;font-size:14px;line-height:22px;display:flex}
.dmpCell:hover{background:var(--dsw-alias-interactive-bg-hover)}
.dmpCellLabel{text-overflow:ellipsis;white-space:nowrap;flex:auto;min-width:0;overflow:hidden}
.dmpCellValue{text-overflow:ellipsis;white-space:nowrap;min-width:0;color:var(--dsw-alias-label-tertiary);flex:0 auto;overflow:hidden}
.dmpCellChevron{color:var(--dsw-alias-label-tertiary);flex:none}
`;
		function installStyles() {
			if (typeof document === "undefined") return () => {};
			const existing = document.querySelector(`style[data-plugin-css="${STYLE_ID}"]`);
			if (existing) return () => {};
			const tag = document.createElement("style");
			tag.dataset.plugin = "dsh-model-picker-search";
			tag.dataset.pluginCss = STYLE_ID;
			tag.textContent = css;
			document.head.appendChild(tag);
			return () => {
				tag.remove();
			};
		}
		//#endregion
		//#region locales.js
		/** Dictionary namespace owned by this plugin. */
		const NS = "model-picker-search";
		const zh = {
			"trigger.fallback": "选择模型",
			"trigger.selectAria": "选择模型",
			"trigger.aria": "选择模型，当前 {model}",
			"trigger.ariaEffort": "选择模型，当前 {model}，推理等级 {effort}",
			"menu.aria": "模型与推理等级",
			"menu.model": "模型",
			"menu.effort": "推理等级",
			"menu.back": "返回",
			"effort.providerDefault": "Default",
			"status.loading": "正在刷新模型列表…",
			"error.action": "模型操作失败：{message}",
			"action.reload": "重新加载",
			"warning.groupLoad": "{name} 加载失败：{message}",
			"empty.models": "没有可用的模型。",
			"empty.efforts": "当前模型未提供推理等级。",
			"empty.filtered": "没有匹配的模型",
			"search.placeholder": "搜索模型或提供方…",
			"search.clear": "清除搜索",
			"search.summary": "模型 {shown}/{total}",
			"filter.all": "全部",
			"filter.aria": "按提供方筛选"
		};
		const en = {
			"trigger.fallback": "Select model",
			"trigger.selectAria": "Select model",
			"trigger.aria": "Select model, current {model}",
			"trigger.ariaEffort": "Select model, current {model}, reasoning effort {effort}",
			"menu.aria": "Model and reasoning effort",
			"menu.model": "Model",
			"menu.effort": "Effort",
			"menu.back": "Back",
			"effort.providerDefault": "Default",
			"status.loading": "Refreshing model list…",
			"error.action": "Model operation failed: {message}",
			"action.reload": "Reload",
			"warning.groupLoad": "{name} failed to load: {message}",
			"empty.models": "No models available.",
			"empty.efforts": "This model provides no reasoning effort levels.",
			"empty.filtered": "No matching models",
			"search.placeholder": "Search models or providers…",
			"search.clear": "Clear search",
			"search.summary": "{shown} of {total} models",
			"filter.all": "All",
			"filter.aria": "Filter by provider"
		};
		const ru = {
			"trigger.fallback": "Выбор модели",
			"trigger.selectAria": "Выбрать модель",
			"trigger.aria": "Выбор модели, текущая: {model}",
			"trigger.ariaEffort": "Выбор модели, текущая: {model}, глубина размышлений: {effort}",
			"menu.aria": "Модель и глубина размышлений",
			"menu.model": "Модель",
			"menu.effort": "Размышления",
			"menu.back": "Назад",
			"effort.providerDefault": "По умолчанию",
			"status.loading": "Обновление списка моделей…",
			"error.action": "Не удалось выполнить действие с моделью: {message}",
			"action.reload": "Обновить",
			"warning.groupLoad": "{name}: не удалось загрузить: {message}",
			"empty.models": "Нет доступных моделей.",
			"empty.efforts": "Эта модель не предоставляет уровней глубины размышлений.",
			"empty.filtered": "Нет подходящих моделей",
			"search.placeholder": "Поиск по моделям и провайдерам…",
			"search.clear": "Очистить поиск",
			"search.summary": "Моделей: {shown} из {total}",
			"filter.all": "Все",
			"filter.aria": "Фильтр по провайдеру"
		};
		//#endregion
		//#region filtering.js
		/**
		 * Case-insensitive substring match of the search query against a model's
		 * name, id, description, and its provider's name/id.
		 * @param query - normalized search text ("" matches everything).
		 * @param group - the model's provider group.
		 * @param model - the candidate model.
		 * @returns whether the model passes the query filter.
		 */
		function modelMatches(query, group, model) {
			if (query === "") return true;
			return model.name.toLowerCase().includes(query) || model.id.toLowerCase().includes(query) || group.name.toLowerCase().includes(query) || group.id.toLowerCase().includes(query) || model.description !== undefined && model.description.toLowerCase().includes(query);
		}
		//#endregion
		//#region ModelPickerPlus.js
		/**
		 * ModelPickerPlus: the composer's named model seat
		 * (`conversation.input.model`), registered at priority -1 to shadow the
		 * stock ModelSelect (lowest priority renders). Same data and submission
		 * path — the per-session ModelDirectory — with a search box and provider
		 * filter chips above the provider-grouped model list. If this component
		 * throws during render, the slot machinery abdicates the entry and the
		 * stock picker renders again.
		 *
		 * @param props - owner share (locked) + injected face (shared directory
		 * store/verbs) + the standard locale seat.
		 * @returns the trigger and, while open, the two-level menu.
		 */
		function ModelPickerPlus({ locked, available, directory, load, select, t }) {
			const state = (0, react.useSyncExternalStore)((fn) => directory.subscribe(fn), () => directory.getSnapshot());
			const [open, setOpen] = (0, react.useState)(false);
			const [pane, setPane] = (0, react.useState)("root");
			const [query, setQuery] = (0, react.useState)("");
			const [providerFilter, setProviderFilter] = (0, react.useState)(null);
			const [menuMaxHeight, setMenuMaxHeight] = (0, react.useState)(480);
			const lastActionRef = (0, react.useRef)("load");
			const [toast, setToast] = (0, react.useState)(null);
			const toastSeq = (0, react.useRef)(0);
			const rootRef = (0, react.useRef)(null);
			const triggerRef = (0, react.useRef)(null);
			const searchRef = (0, react.useRef)(null);
			const itemRefs = (0, react.useRef)([]);
			const id = (0, react.useId)();
			const choices = (0, react.useMemo)(() => state.groups.flatMap((group) => group.models.map((model) => ({
				group,
				model,
				selection: {
					provider: group.id,
					model: model.id,
					...model.reasoning?.defaultEffort === undefined ? {} : { reasoningEffort: model.reasoning.defaultEffort }
				}
			}))), [state.groups]);
			const currentChoice = choices[state.current === null ? -1 : choices.findIndex((c) => c.selection.provider === state.current?.provider && c.selection.model === state.current.model)];
			const reasoning = currentChoice?.model.reasoning;
			const effectiveEffort = state.current?.reasoningEffort ?? reasoning?.defaultEffort;
			const effortLabel = reasoning === undefined ? undefined : effectiveEffort === undefined ? t("effort.providerDefault") : reasoning.efforts.find((level) => level.id === effectiveEffort)?.name ?? effectiveEffort;
			const effortChoices = (0, react.useMemo)(() => reasoning === undefined ? [] : [...reasoning.defaultEffort === undefined ? [{
				key: "provider-default",
				effort: undefined,
				label: t("effort.providerDefault")
			}] : [], ...reasoning.efforts.map((effort) => ({
				key: `effort:${effort.id}`,
				effort: effort.id,
				label: effort.name,
				...effort.description === undefined ? {} : { description: effort.description }
			}))], [reasoning, t]);
			const totalModels = choices.length;
			const filteredGroups = (0, react.useMemo)(() => {
				const q = query.trim().toLowerCase();
				return state.groups.flatMap((group) => {
					if (providerFilter !== null && providerFilter !== group.id) return [];
					const models = group.models.filter((model) => modelMatches(q, group, model));
					return models.length === 0 ? [] : [{ ...group, models }];
				});
			}, [state.groups, query, providerFilter]);
			const shownModels = (0, react.useMemo)(() => filteredGroups.reduce((sum, group) => sum + group.models.length, 0), [filteredGroups]);
			const busy = state.status === "selecting";
			const reload = () => {
				lastActionRef.current = "load";
				load();
			};
			(0, react.useEffect)(() => {
				if (available) {
					lastActionRef.current = "load";
					load();
				}
			}, [available, load]);
		(0, react.useEffect)(() => {
			if (!open) return;
			const closeOutside = (event) => {
				if (!rootRef.current?.contains(event.target)) setOpen(false);
			};
			document.addEventListener("mousedown", closeOutside);
			return () => {
				document.removeEventListener("mousedown", closeOutside);
			};
		}, [open]);
		(0, react.useEffect)(() => {
			if (!open) return;
			const fitToViewport = () => {
				const rect = triggerRef.current?.getBoundingClientRect();
				if (!rect) return;
				const available = rect.top - 26;
				setMenuMaxHeight(Math.max(220, Math.min(480, available)));
			};
			fitToViewport();
			window.addEventListener("resize", fitToViewport);
			return () => {
				window.removeEventListener("resize", fitToViewport);
			};
		}, [open]);
			if (!available) return null;
			const show = () => {
				setPane("root");
				setQuery("");
				setProviderFilter(null);
				setOpen(true);
				reload();
			};
			const close = (restoreFocus = false) => {
				setOpen(false);
				setPane("root");
				setQuery("");
				setProviderFilter(null);
				if (restoreFocus) queueMicrotask(() => {
					triggerRef.current?.focus();
				});
			};
			const openModels = () => {
				setPane("model");
				queueMicrotask(() => {
					searchRef.current?.focus();
				});
			};
			const moveFocus = (offset) => {
				const items = itemRefs.current.filter((item) => item !== null);
				if (items.length === 0) return;
				const active = items.findIndex((item) => item === document.activeElement);
				items[(Math.max(active, 0) + offset + items.length) % items.length]?.focus();
			};
			const onRootKeyDown = (event) => {
				if (event.key === "Escape" && open) {
					event.preventDefault();
					if (pane !== "root") setPane("root");
					else close(true);
					return;
				}
				if (!open) return;
				if (event.key === "ArrowDown" || event.key === "ArrowUp") {
					event.preventDefault();
					moveFocus(event.key === "ArrowDown" ? 1 : -1);
				}
			};
			const onSearchKeyDown = (event) => {
				if (event.key === "ArrowDown") {
					event.preventDefault();
					moveFocus(1);
				}
				if (event.key === "Escape" && query !== "") {
					event.stopPropagation();
					setQuery("");
				}
			};
			const onBlur = (event) => {
				if (event.relatedTarget instanceof Node && rootRef.current?.contains(event.relatedTarget)) return;
				close();
			};
			const settleSelection = (accepted) => {
				if (accepted) {
					if (rootRef.current !== null) close(true);
					return;
				}
				const message = directory.getSnapshot().error;
				if (message !== null) {
					toastSeq.current += 1;
					setToast({
						seq: toastSeq.current,
						text: t("error.action", { message })
					});
				}
			};
			const choose = (selection) => {
				if (state.current?.provider === selection.provider && state.current.model === selection.model) {
					close(true);
					return;
				}
				lastActionRef.current = "select";
				select(selection).then(settleSelection);
			};
			const chooseEffort = (effort) => {
				if (state.current === null) return;
				if (effectiveEffort === effort) {
					close(true);
					return;
				}
				const selection = {
					provider: state.current.provider,
					model: state.current.model,
					...effort === undefined ? {} : { reasoningEffort: effort }
				};
				lastActionRef.current = "select";
				select(selection).then(settleSelection);
			};
			const modelLabel = currentChoice?.model.name ?? t("trigger.fallback");
			const triggerLabel = effortLabel === undefined ? modelLabel : `${modelLabel} · ${effortLabel}`;
			const triggerAria = currentChoice === undefined ? t("trigger.selectAria") : effortLabel === undefined ? t("trigger.aria", { model: modelLabel }) : t("trigger.ariaEffort", {
				model: modelLabel,
				effort: effortLabel
			});
			itemRefs.current = [];
			let itemIndex = 0;
			const itemRef = () => {
				const at = itemIndex++;
				return (node) => {
					itemRefs.current[at] = node;
				};
			};
			const filtering = query.trim() !== "" || providerFilter !== null;
			return (0, react_jsx_runtime.jsxs)("div", {
				ref: rootRef,
				className: "dmpRoot",
				onKeyDown: onRootKeyDown,
				onBlur,
				children: [
					(0, react_jsx_runtime.jsxs)("button", {
						ref: triggerRef,
						type: "button",
						className: "dmpTrigger",
						"aria-label": triggerAria,
						"aria-haspopup": "menu",
						"aria-expanded": open,
						"aria-controls": open ? `${id}-menu` : undefined,
						title: triggerLabel,
						disabled: locked,
						onClick: () => {
							if (open) close();
							else show();
						},
						children: [
							(0, react_jsx_runtime.jsx)("span", {
								className: "dmpTriggerLabel",
								children: modelLabel
							}),
							effortLabel !== undefined && (0, react_jsx_runtime.jsx)("span", {
								className: "dmpTriggerEffort",
								children: effortLabel
							}),
							(0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.IconChevronDownOutline14, {
								className: open ? "dmpChevron dmpChevronOpen" : "dmpChevron"
							})
						]
					}),
				open && (0, react_jsx_runtime.jsxs)("div", {
					id: `${id}-menu`,
					className: "dmpMenu",
					style: { maxHeight: menuMaxHeight },
					role: "menu",
						"aria-label": t("menu.aria"),
						"aria-busy": state.status === "loading" || busy,
						children: [
							pane === "root" && (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
								(0, react_jsx_runtime.jsxs)("button", {
									ref: itemRef(),
									type: "button",
									role: "menuitem",
									className: "dmpCell",
									onClick: openModels,
									children: [
										(0, react_jsx_runtime.jsx)("span", {
											className: "dmpCellLabel",
											children: t("menu.model")
										}),
										(0, react_jsx_runtime.jsx)("span", {
											className: "dmpCellValue",
											children: modelLabel
										}),
										(0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.IconChevronRightOutline14, { className: "dmpCellChevron" })
									]
								}),
								reasoning !== undefined && (0, react_jsx_runtime.jsxs)("button", {
									ref: itemRef(),
									type: "button",
									role: "menuitem",
									className: "dmpCell",
									onClick: () => {
										setPane("effort");
									},
									children: [
										(0, react_jsx_runtime.jsx)("span", {
											className: "dmpCellLabel",
											children: t("menu.effort")
										}),
										(0, react_jsx_runtime.jsx)("span", {
											className: "dmpCellValue",
											children: effortLabel
										}),
										(0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.IconChevronRightOutline14, { className: "dmpCellChevron" })
									]
								})
							] }),
							pane === "model" && (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
								(0, react_jsx_runtime.jsxs)("button", {
									ref: itemRef(),
									type: "button",
									role: "menuitem",
									className: "dmpBack",
									onClick: () => {
										setPane("root");
									},
									children: [
										(0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.IconChevronDownOutline14, { style: { transform: "rotate(90deg)" } }),
										(0, react_jsx_runtime.jsx)("span", { children: t("menu.back") })
									]
								}),
								(0, react_jsx_runtime.jsxs)("div", {
									className: "dmpSearchWrap",
									children: [
										(0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.IconSearchOutline16, {}),
										(0, react_jsx_runtime.jsx)("input", {
											ref: searchRef,
											type: "text",
											className: "dmpSearch",
											placeholder: t("search.placeholder"),
											"aria-label": t("search.placeholder"),
											value: query,
											onChange: (event) => {
												setQuery(event.target.value);
											},
											onKeyDown: onSearchKeyDown
										}),
										query !== "" && (0, react_jsx_runtime.jsx)("button", {
											type: "button",
											className: "dmpSearchClear",
											"aria-label": t("search.clear"),
											onClick: () => {
												setQuery("");
												searchRef.current?.focus();
											},
											children: [(0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.IconCloseFill14, {})]
										})
									]
								}),
								state.groups.length > 1 && (0, react_jsx_runtime.jsxs)("div", {
									className: "dmpFilters",
									role: "group",
									"aria-label": t("filter.aria"),
									children: [
										(0, react_jsx_runtime.jsx)("span", { children: t("filter.aria") }),
										(0, react_jsx_runtime.jsx)("button", {
											ref: itemRef(),
											type: "button",
											className: "dmpChip",
											"aria-pressed": providerFilter === null,
											onClick: () => {
												setProviderFilter(null);
											},
											children: [(0, react_jsx_runtime.jsx)("span", {
												className: "dmpChipLabel",
												children: t("filter.all")
											})]
										}),
										state.groups.map((group) => (0, react_jsx_runtime.jsx)("button", {
											ref: itemRef(),
											type: "button",
											className: "dmpChip",
											"aria-pressed": providerFilter === group.id,
											title: group.name,
											onClick: () => {
												setProviderFilter(providerFilter === group.id ? null : group.id);
											},
											children: [(0, react_jsx_runtime.jsx)("span", {
												className: "dmpChipLabel",
												children: group.name
											})]
										}, group.id))
									]
								}),
								filtering && (0, react_jsx_runtime.jsx)("div", {
									className: "dmpSummary",
									children: t("search.summary", { shown: shownModels, total: totalModels })
								}),
								state.status === "loading" && (0, react_jsx_runtime.jsx)("div", {
									className: "dmpStatus",
									children: t("status.loading")
								}),
								state.error !== null && lastActionRef.current === "load" && (0, react_jsx_runtime.jsxs)("div", {
									className: "dmpError",
									children: [
										(0, react_jsx_runtime.jsx)("span", { children: t("error.action", { message: state.error }) }),
										(0, react_jsx_runtime.jsx)("button", {
											type: "button",
											className: "dmpRetry",
											onClick: reload,
											children: t("action.reload")
										})
									]
								}),
								state.failures.map((failure) => (0, react_jsx_runtime.jsxs)("div", {
									className: "dmpWarning",
									children: [
										(0, react_jsx_runtime.jsx)("span", { children: t("warning.groupLoad", {
											name: failure.name,
											message: failure.message
										}) }),
										(0, react_jsx_runtime.jsx)("button", {
											type: "button",
											className: "dmpRetry",
											onClick: reload,
											children: t("action.reload")
										})
									]
								}, failure.id)),
								(0, react_jsx_runtime.jsx)("div", {
									className: "dmpGroups scrollable",
									children: filteredGroups.map((group) => {
										const headingId = `${id}-${group.id}`;
										return (0, react_jsx_runtime.jsxs)("section", {
											role: "group",
											"aria-labelledby": headingId,
											className: "dmpGroup",
											children: [
												(0, react_jsx_runtime.jsx)("div", {
													className: "dmpGroupTitle",
													id: headingId,
													children: group.name
												}),
												group.models.map((model) => {
													const selected = state.current?.provider === group.id && state.current.model === model.id;
													return (0, react_jsx_runtime.jsxs)("button", {
														ref: itemRef(),
														type: "button",
														role: "menuitemradio",
														"aria-checked": selected,
														className: selected ? "dmpOption dmpSelected" : "dmpOption",
														title: model.name,
														disabled: busy,
														onClick: () => {
															choose({
																provider: group.id,
																model: model.id
															});
														},
														children: [
															(0, react_jsx_runtime.jsxs)("span", {
																className: "dmpOptionCopy",
																children: [
																	(0, react_jsx_runtime.jsx)("span", {
																		className: "dmpModelName",
																		children: model.name
																	}),
																	filtering && model.id !== model.name && (0, react_jsx_runtime.jsx)("span", {
																		className: "dmpModelId",
																		children: model.id
																	}),
																	model.description !== undefined && (0, react_jsx_runtime.jsx)("span", {
																		className: "dmpDescription",
																		children: model.description
																	})
																]
															}),
															(0, react_jsx_runtime.jsx)("span", {
																className: "dmpCheck",
																children: selected ? (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.IconCheckOutline16, {}) : null
															})
														]
													}, model.id);
												})
											]
										}, group.id);
									})
								}),
								state.status === "ready" && choices.length === 0 && (0, react_jsx_runtime.jsx)("div", {
									className: "dmpEmpty",
									children: t("empty.models")
								}),
								state.status === "ready" && choices.length > 0 && filtering && shownModels === 0 && (0, react_jsx_runtime.jsx)("div", {
									className: "dmpEmpty",
									children: t("empty.filtered")
								})
							] }),
							pane === "effort" && (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
								(0, react_jsx_runtime.jsxs)("button", {
									ref: itemRef(),
									type: "button",
									role: "menuitem",
									className: "dmpBack",
									onClick: () => {
										setPane("root");
									},
									children: [
										(0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.IconChevronDownOutline14, { style: { transform: "rotate(90deg)" } }),
										(0, react_jsx_runtime.jsx)("span", { children: t("menu.back") })
									]
								}),
								state.error !== null && lastActionRef.current === "load" && (0, react_jsx_runtime.jsxs)("div", {
									className: "dmpError",
									children: [
										(0, react_jsx_runtime.jsx)("span", { children: t("error.action", { message: state.error }) }),
										(0, react_jsx_runtime.jsx)("button", {
											type: "button",
											className: "dmpRetry",
											onClick: reload,
											children: t("action.reload")
										})
									]
								}),
								effortChoices.length === 0 ? (0, react_jsx_runtime.jsx)("div", {
									className: "dmpEmpty",
									children: t("empty.efforts")
								}) : effortChoices.map((level) => (0, react_jsx_runtime.jsxs)("button", {
									ref: itemRef(),
									type: "button",
									role: "menuitemradio",
									"aria-checked": effectiveEffort === level.effort,
									className: effectiveEffort === level.effort ? "dmpOption dmpSelected" : "dmpOption",
									disabled: busy,
									onClick: () => {
										chooseEffort(level.effort);
									},
									children: [
										(0, react_jsx_runtime.jsxs)("span", {
											className: "dmpOptionCopy",
											children: [
												(0, react_jsx_runtime.jsx)("span", {
													className: "dmpModelName",
													children: level.label
												}),
												level.description !== undefined && (0, react_jsx_runtime.jsx)("span", {
													className: "dmpDescription",
													children: level.description
												})
											]
										}),
										(0, react_jsx_runtime.jsx)("span", {
											className: "dmpCheck",
											children: effectiveEffort === level.effort ? (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.IconCheckOutline16, {}) : null
										})
									]
								}, level.key))
							] })
						]
					}),
					toast !== null && (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.Toast, {
						text: toast.text,
						icon: (0, react_jsx_runtime.jsx)(_deepseek_ai_dsh_client_ui_primitives.IconWarningOutline16, {}),
						anchor: rootRef.current?.closest("[data-composer-card]") ?? null,
						onDone: () => {
							setToast(null);
						}
					}, toast.seq)
				]
			});
		}
		//#endregion
		//#region index.js
		/**
		 * Client plugin body: register the `model-picker-search` dictionaries,
		 * then register the composer model seat at priority -1 so this enhanced
		 * picker shadows the stock entry (lowest priority renders; a render
		 * crash abdicates the entry back to the stock picker).
		 * @param ctx - client root context.
		 */
		function apply(ctx) {
			ctx.effect(() => ctx.locale.register(NS, {
				zh,
				en,
				ru
			}), "model-picker-search: dictionaries");
			ctx.effect(() => installStyles(), "model-picker-search: styles");
			ctx.inject(["slots", "modelDirectories"], (scope) => {
				const models = scope.modelDirectories;
				const sessions = scope.sessions;
				scope.slots.inject("conversation.input.model", () => scope.slots.register({
					name: "conversation.input.model",
					priority: -1,
					locale: NS,
					registrant: "dsh-model-picker-search",
					inject: (sessionId) => {
						const directory = models.directoryFor(sessionId);
						const available = sessions.subagentAddress(sessionId) === undefined;
						return {
							available,
							directory: directory.store,
							load: () => {
								if (available) directory.load().catch(() => {});
							},
							select: (selection) => available ? directory.select(selection).then(() => true, () => false) : Promise.resolve(false)
						};
					}
				}, ModelPickerPlus));
			});
		}
		exports.apply = apply;
		exports.inject = ["locale", "sessions", "slots", "modelDirectories"];
		return module.exports;
	}
});
