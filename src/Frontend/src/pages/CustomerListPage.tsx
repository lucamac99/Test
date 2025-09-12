import { ApiService, Customer } from "../services/api";
import { useSearch } from "../hooks/useApi";
import { TableColumn } from "../types/utils";
import PageLayout from "../components/PageLayout";

export default function CustomerListPage() {
  const {
    searchText,
    data: customers,
    loading,
    error,
    handleSearchChange,
  } = useSearch(ApiService.getCustomers, '', 300);

  // Define table columns with proper typing
  const columns: TableColumn<Customer>[] = [
    {
      key: 'name',
      label: 'Name',
      width: '20%',
    },
    {
      key: 'address',
      label: 'Address',
      width: '25%',
    },
    {
      key: 'email',
      label: 'Email',
      width: '20%',
    },
    {
      key: 'phone',
      label: 'Phone',
      width: '15%',
    },
    {
      key: 'iban',
      label: 'IBAN',
      width: '20%',
    },
    {
      key: 'customerCategory',
      label: 'Category Code',
      width: '15%',
      render: (value: Customer[keyof Customer]) => {
        const category = value as Customer['customerCategory'];
        return category?.code || '-';
      },
    },
    {
      key: 'customerCategory',
      label: 'Category Description',
      width: '20%',
      render: (value: Customer[keyof Customer]) => {
        const category = value as Customer['customerCategory'];
        return category?.description || '-';
      },
    },
  ];

  const convertToXML = (data: Customer[]): string => {
    let xml = '<?xml version="1.0" encoding="UTF-8"?>\n';
    xml += '<customers>\n';
    
    data.forEach(customer => {
      xml += '  <customer>\n';
      xml += `    <id>${customer.id}</id>\n`;
      xml += `    <name><![CDATA[${customer.name}]]></name>\n`;
      xml += `    <address><![CDATA[${customer.address}]]></address>\n`;
      xml += `    <email><![CDATA[${customer.email}]]></email>\n`;
      xml += `    <phone><![CDATA[${customer.phone}]]></phone>\n`;
      xml += `    <iban><![CDATA[${customer.iban}]]></iban>\n`;
      
      if (customer.customerCategory) {
        xml += '    <customerCategory>\n';
        xml += `      <code><![CDATA[${customer.customerCategory.code}]]></code>\n`;
        xml += `      <description><![CDATA[${customer.customerCategory.description}]]></description>\n`;
        xml += '    </customerCategory>\n';
      } else {
        xml += '    <customerCategory />\n';
      }
      
      xml += '  </customer>\n';
    });
    
    xml += '</customers>';
    return xml;
  };

  const handleExportXML = () => {
    if (!customers || customers.length === 0) {
      alert('No data to export');
      return;
    }

    const xmlContent = convertToXML(customers);
    const blob = new Blob([xmlContent], { type: 'application/xml' });
    const url = URL.createObjectURL(blob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = `customers_${new Date().toISOString().split('T')[0]}.xml`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <PageLayout
      title="Customers"
      searchPlaceholder="Search customers by name or email..."
      emptyMessage="No customers found"
      data={customers}
      loading={loading}
      error={error}
      searchText={searchText}
      onSearchChange={handleSearchChange}
      columns={columns}
      exportAction={{
        label: 'Export XML',
        onClick: handleExportXML,
        disabled: !customers || customers.length === 0,
      }}
    />
  );
}