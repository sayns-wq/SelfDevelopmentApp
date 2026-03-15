import { ref } from "vue";

export interface Data {
  id: number;
  [key: string]: number | boolean;
}

export function useGoogleSheets() {
  const data = ref<Data[]>([]);
  const loading = ref(false);
  const error = ref<string | null>(null);

  const SCRIPT_URL =
    "https://script.google.com/macros/s/AKfycbyJ781KTGobaTEALF6UAYaF2mNE4soyhYmI_P_YgdnWUey5LgZkpZVqG3dDO-AqmbX7/exec";

  const fetchData = async () => {
    loading.value = true;
    error.value = null;

    try {
      const response = await fetch(SCRIPT_URL);
      const result = await response.json();

      if (result.success) {
        data.value = result.data;
      } else {
        error.value = "Ошибка при получении данных";
      }
    } catch (err) {
      error.value = err instanceof Error ? err.message : "Неизвестная ошибка";
    } finally {
      loading.value = false;
    }
  };

  const postData = async (rowData: Record<string, string>) => {
    loading.value = true;
    error.value = null;

    try {
      const response = await fetch(SCRIPT_URL, {
        method: "POST",
        body: JSON.stringify(rowData),
      });

      const result = await response.json();
      return result;
    } catch (err) {
      error.value = err instanceof Error ? err.message : "Ошибка отправки";
      throw err;
    } finally {
      loading.value = false;
    }
  };

  return {
    data,
    loading,
    error,
    fetchData,
    postData,
  };
}
