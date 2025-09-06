import { defineStore } from "pinia";
import { ref } from "vue";

export const useFinancialStore = defineStore("financial", () => {
    const finiancial = ref([]);
    return { finiancial }
});
