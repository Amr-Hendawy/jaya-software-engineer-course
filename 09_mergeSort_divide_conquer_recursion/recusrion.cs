using Microsoft.VisualBasic;

class Program
{
    public static Int64 Factorial(Int64 num)
    {
        if (num == 1)
        {
            return 1;
        }
        else
        {
            return num + Factorial(num - 1);
        }
    }
    public static void main(Strings[] args)
    {
        Console.WriteLine(Factorila(4));
    }
}

