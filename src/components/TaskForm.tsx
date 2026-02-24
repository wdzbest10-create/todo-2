"use client";
import { useEffect } from "react";
import { useForm, useWatch } from "react-hook-form";
import {
  TaskFormProps,
  VALIDATION,
  FormState,
  EMPTY_FORM,
} from "../types/task";

/** 入力フィールドの共通スタイル */
const inputClassName =
  "w-full border rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400";

/**
 * タスク追加・編集フォームコンポーネント
 */
function TaskFormComponent({
  form,
  isEditing,
  onSave,
  onCancel,
}: TaskFormProps) {
  /* React-hook-form導入 */
  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors, isValid },
  } = useForm<FormState>({
    defaultValues: { title: "", dueDate: "", memo: "", priority: "middle" },
    mode: "onChange",
  });

  // 編集時・新規時の初期値を型安全に統一
  useEffect(() => {
    reset(form || EMPTY_FORM);
  }, [form, reset]);

  // 文字数カウント
  const titleValue = useWatch({ control, name: "title" }) || "";
  const memoValue = useWatch({ control, name: "memo" }) || "";

  // 保存処理
  const onSubmit = (data: FormState) => {
    onSave(data);

    // 新規追加時のみリセット
    if (!isEditing) {
      reset();
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="w-full max-w-md bg-white rounded-xl shadow p-4 space-y-4"
    >
      <h3 className="text-lg font-bold">
        {isEditing ? "タスクを編集" : "タスクを追加"}
      </h3>

      {/* タイトル */}
      <div className="space-y-1">
        <label className="text-sm font-medium">
          タイトル（{VALIDATION.TITLE_MAX_LENGTH}文字以内・必須）
        </label>
        <input
          className={inputClassName}
          placeholder="タスク名を入力"
          {...register("title", {
            required: "タイトルは必須です",
            maxLength: {
              value: VALIDATION.TITLE_MAX_LENGTH,
              message: `最大${VALIDATION.TITLE_MAX_LENGTH}文字です`,
            },
          })}
        />
        {errors.title && (
          <p className="text-xs text-red-500">{errors.title.message}</p>
        )}
        <div
          className={`text-xs text-right ${
            titleValue.length > VALIDATION.TITLE_MAX_LENGTH
              ? "text-red-500"
              : "text-gray-500"
          }`}
        >
          {titleValue.length}/{VALIDATION.TITLE_MAX_LENGTH}
        </div>
      </div>

      {/* 期限 */}
      <div className="space-y-1">
        <label className="text-sm font-medium">期限</label>
        <input
          className={inputClassName}
          type="date"
          {...register("dueDate")}
        />
      </div>

      {/* メモ */}
      <div className="space-y-1">
        <label className="text-sm font-medium">
          メモ（{VALIDATION.MEMO_MAX_LENGTH}文字以内）
        </label>
        <textarea
          className={inputClassName}
          rows={3}
          placeholder="メモを入力"
          {...register("memo", {
            maxLength: {
              value: VALIDATION.MEMO_MAX_LENGTH,
              message: `最大${VALIDATION.MEMO_MAX_LENGTH}文字です`,
            },
          })}
        />
        {errors.memo && (
          <p className="text-xs text-red-500">{errors.memo.message}</p>
        )}
        <div
          className={`text-xs text-right ${
            memoValue.length > VALIDATION.MEMO_MAX_LENGTH
              ? "text-red-500"
              : "text-gray-500"
          }`}
        >
          {memoValue.length}/{VALIDATION.MEMO_MAX_LENGTH}
        </div>
      </div>

      {/* 優先度 */}
      <div className="space-y-1">
        <label className="text-sm font-medium">優先度</label>
        <select className={inputClassName} {...register("priority")}>
          <option value="high">高</option>
          <option value="middle">中</option>
          <option value="low">低</option>
        </select>
      </div>

      {/* ボタン */}
      <div className="flex gap-2 pt-2">
        <button
          type="submit"
          className="flex-1 bg-blue-500 text-white py-2 rounded hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed"
          disabled={!isValid}
        >
          保存する
        </button>
        <button
          type="button"
          className="flex-1 bg-gray-200 text-gray-700 py-2 rounded hover:bg-gray-300"
          onClick={onCancel}
        >
          キャンセル
        </button>
      </div>
    </form>
  );
}

export default TaskFormComponent;
