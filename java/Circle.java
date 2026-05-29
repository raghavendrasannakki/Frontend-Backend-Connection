import java.util.Scanner;
class Circle
{
	public static void main(String[] args)
	{
		int r;
		double area,cir,pi=3.142;
		Scanner sc=new Scanner(System.in);
		System.out.println("Enter the radius value");
		r=sc.nextInt();
		area=pi*r*r;
		cir=2*pi*r;
		System.out.println("Area of circle is:"+area);
		System.out.println("Circumference of circle is:"+cir);
	}
}