#include <iostream>
using namespace std;

void Merge(int array[], int start, int midpoint, int end)
{
    int i, j, k;
    int left_length = midpoint - start + 1;
    int right_length = end - midpoint;

    int *left_array = new int[left_length];
    int *right_array = new int[right_length];

    // Copy elements to left array
    for (int i = 0; i < left_length; i++)
    {
        left_array[i] = array[start + i];
    }
    // Copy elements to right array
    for (int j = 0; j < right_length; j++)
    {
        right_array[j] = array[midpoint + 1 + j];
    }
    i = 0;
    j = 0;
    k = start;

    // Compare and merge

    while (i < left_length && j < right_length)
    {
        if (left_array[i] <= right_array[j])
        {
            array[k] = left_array[i];
            i++;
        }
        else
        {
            array[k] = right_array[j];
            j++;
        }
        k++;
    }
    while (i < left_length)
    {
        array[k] = left_array[i];
        i++;
        k++;
    }
    while (j < right_length)
    {
        array[k] = right_array[j];
        j++;
        k++;
    }
    // Free Aloocated Memeroy
    delete[] left_array;
    delete[] right_array;
}

void MergeSort(int array[], int start, int end)
{
    if (start >= end)
        return;
    int midpoint = (start + end) / 2;
    // Divide
    MergeSort(array, start, midpoint);
    MergeSort(array, midpoint + 1, end);

    // Merge
    Merge(array, start, midpoint, end);
}

int main()
{
    int array[] = {9, 5, 1, 4};
    int size = sizeof(array) / sizeof(array[0]);

    // Before sorting
    for (int i = 0; i < size; i++)
    {
        cout << array[i] << " ";
    }
    cout << endl;

    MergeSort(array, 0, size - 1);
    // After sorting
    for (int i = 0; i < size; i++)
    {
        cout << array[i] << " ";
    }
    cout << endl;

    return 0;
}